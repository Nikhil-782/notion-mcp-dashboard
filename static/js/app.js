(() => {
  const BACKEND_URL = "https://hut-why-gulf.ngrok-free.dev";
  const HEALTH_ENDPOINT = `${BACKEND_URL}/health`;
  const RUN_ENDPOINT = `${BACKEND_URL}/run`;
  // Elements
  const promptInput = document.getElementById("promptInput");
  const sendBtn = document.getElementById("sendBtn");
  const clearBtn = document.getElementById("clearBtn");
  const clearChatBtn = document.getElementById("clearChatBtn");
  const chatBody = document.getElementById("chatBody");
  const statusBadge = document.getElementById("statusBadge");
  const statusDot = document.getElementById("statusDot");
  const statusText = document.getElementById("statusText");
  const toastContainer = document.getElementById("toastContainer");
  const quickCards = document.querySelectorAll(".quick-card");
  let isLoading = false;
  // Configure marked
  if (window.marked) {
    marked.setOptions({
      breaks: true,
      gfm: true,
      highlight: (code, lang) => {
        if (window.hljs && lang && hljs.getLanguage(lang)) {
          try { return hljs.highlight(code, { language: lang }).value; } catch (_) {}
        }
        return window.hljs ? hljs.highlightAuto(code).value : code;
      },
    });
  }
  // ===== Toasts =====
  function toast(message, type = "info") {
    const icons = { success: "fa-circle-check", error: "fa-circle-exclamation", info: "fa-circle-info" };
    const el = document.createElement("div");
    el.className = `toast-item ${type}`;
    el.innerHTML = `<i class="fa-solid ${icons[type] || icons.info}"></i><span>${escapeHtml(message)}</span>`;
    toastContainer.appendChild(el);
    setTimeout(() => {
      el.style.opacity = "0";
      el.style.transform = "translateX(20px)";
      el.style.transition = "all 0.3s ease";
      setTimeout(() => el.remove(), 300);
    }, 3500);
  }
  function escapeHtml(s) {
    return String(s).replace(/[&<>"']/g, (c) => ({
      "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;",
    })[c]);
  }
  function timeNow() {
    return new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" });
  }
  // ===== Empty state =====
  function clearEmptyState() {
    const empty = chatBody.querySelector(".empty-state");
    if (empty) empty.remove();
  }
  function showEmptyState() {
    chatBody.innerHTML = `
      <div class="empty-state">
        <div class="empty-icon"><i class="fa-regular fa-comments"></i></div>
        <h6>No messages yet</h6>
        <p>Send a prompt or pick a quick action to start interacting with your Notion workspace.</p>
      </div>`;
  }
  // ===== Render bubble =====
  function addBubble({ role, content, isMarkdown = false, isError = false }) {
    clearEmptyState();
    const bubble = document.createElement("div");
    bubble.className = `bubble ${isError ? "error" : role}`;
    const icon = role === "user" ? "fa-user" : isError ? "fa-triangle-exclamation" : "fa-robot";
    const label = isError ? "Error" : role === "user" ? "You" : "Assistant";
    const bodyHtml = isMarkdown && window.marked
      ? `<div class="markdown">${marked.parse(content || "")}</div>`
      : `<div>${escapeHtml(content || "")}</div>`;
    bubble.innerHTML = `
      <div class="bubble-meta">
        <span class="bubble-role"><i class="fa-solid ${icon}"></i> ${label}</span>
        <div class="bubble-actions">
          <span>${timeNow()}</span>
          <button class="bubble-action copy-btn" title="Copy"><i class="fa-regular fa-copy"></i></button>
        </div>
      </div>
      ${bodyHtml}
    `;
    chatBody.appendChild(bubble);
    bubble.querySelector(".copy-btn").addEventListener("click", () => {
      navigator.clipboard.writeText(content || "").then(() => toast("Copied to clipboard", "success"));
    });
    // syntax highlight
    if (window.hljs) bubble.querySelectorAll("pre code").forEach((el) => hljs.highlightElement(el));
    chatBody.scrollTop = chatBody.scrollHeight;
    return bubble;
  }
  function addTypingBubble() {
    clearEmptyState();
    const bubble = document.createElement("div");
    bubble.className = "bubble assistant";
    bubble.dataset.typing = "true";
    bubble.innerHTML = `
      <div class="bubble-meta">
        <span class="bubble-role"><i class="fa-solid fa-robot"></i> Assistant</span>
        <span>${timeNow()}</span>
      </div>
      <div class="typing">
        <span class="typing-dots"><span></span><span></span><span></span></span>
        <span>Agent is thinking…</span>
      </div>`;
    chatBody.appendChild(bubble);
    chatBody.scrollTop = chatBody.scrollHeight;
    return bubble;
  }
  // ===== Health check =====
  async function checkHealth() {
    try {
      const res = await fetch(HEALTH_ENDPOINT, {
        method: "GET",
        headers: { "ngrok-skip-browser-warning": "true" },
      });
      if (!res.ok) throw new Error("Bad status");
      const data = await res.json().catch(() => ({}));
      if (data && (data.status === "ok" || res.ok)) setStatus(true);
      else setStatus(false);
    } catch {
      setStatus(false);
    }
  }
  function setStatus(online) {
    statusBadge.classList.toggle("online", online);
    statusBadge.classList.toggle("offline", !online);
    statusText.textContent = online ? "Backend Online" : "Backend Offline";
  }
  // ===== Send prompt =====
  async function sendPrompt() {
    const task = promptInput.value.trim();
    if (!task) { toast("Please enter a prompt first", "error"); return; }
    if (isLoading) return;
    isLoading = true;
    sendBtn.disabled = true;
    const originalBtnHtml = sendBtn.innerHTML;
    sendBtn.innerHTML = `<span class="spinner-mini me-2"></span><span>Sending…</span>`;
    addBubble({ role: "user", content: task });
    promptInput.value = "";
    const typingEl = addTypingBubble();
    try {
      const res = await fetch(RUN_ENDPOINT, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "ngrok-skip-browser-warning": "true",
        },
        body: JSON.stringify({ task }),
      });
      typingEl.remove();
      if (!res.ok) throw new Error(`Request failed (${res.status})`);
      const data = await res.json().catch(() => ({}));
      const result = data.result || data.message || JSON.stringify(data, null, 2);
      addBubble({ role: "assistant", content: result, isMarkdown: true });
      toast("Response received", "success");
    } catch (err) {
      typingEl.remove();
      addBubble({ role: "assistant", content: `**Request failed.** ${err.message || err}`, isMarkdown: true, isError: true });
      toast("Request failed. Check backend.", "error");
    } finally {
      isLoading = false;
      sendBtn.disabled = false;
      sendBtn.innerHTML = originalBtnHtml;
      promptInput.focus();
    }
  }
  // ===== Events =====
  sendBtn.addEventListener("click", sendPrompt);
  clearBtn.addEventListener("click", () => { promptInput.value = ""; promptInput.focus(); });
  clearChatBtn.addEventListener("click", () => { showEmptyState(); toast("Conversation cleared", "info"); });
  promptInput.addEventListener("keydown", (e) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      sendPrompt();
    }
  });
  quickCards.forEach((card) => {
    card.addEventListener("click", () => {
      const p = card.dataset.prompt || "";
      promptInput.value = p;
      promptInput.focus();
      promptInput.dispatchEvent(new Event("input"));
    });
  });
  // Initial + periodic health check
  checkHealth();
  setInterval(checkHealth, 20000);
})();