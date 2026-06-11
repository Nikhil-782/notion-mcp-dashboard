# 🚀 Notion MCP Dashboard

An AI-powered Notion Workspace Assistant built using **Flask**, **AutoGen**, **OpenRouter**, and **Notion MCP**.

This project allows users to interact with their Notion workspace using natural language. Instead of manually navigating Notion, users can create pages, search content, retrieve users, manage databases, and perform other workspace operations through a conversational interface.

---

## 📌 Overview

Notion MCP Dashboard combines:

* AutoGen Agents
* OpenRouter LLMs
* Notion MCP Server
* Flask Backend
* Modern Web Dashboard

to create a natural-language interface for Notion workspace management.

Example:

```text
Create a new page named "Project Roadmap"
```

The AI agent automatically selects the correct Notion MCP tool and executes the operation.

---

## 📸 Screenshots

### Dashboard Home

![Dashboard](screenshots/dashboard-home.png)

### Creating a Notion Page

![Create Page](screenshots/create-page_1.png)

![Create Page](screenshots/create-page_2.png)

---

## ✨ Features

### 🤖 AI-Powered Notion Assistant

* Natural language interaction
* Automatic tool selection
* Autonomous MCP tool invocation
* AI-driven workspace management

### 📄 Page Management

* Create pages
* Update pages
* Duplicate pages
* Move pages

### 🔍 Search & Retrieval

* Search workspace content
* Fetch page information
* Retrieve comments

### 🗂 Database Operations

* Create databases
* Update data sources
* Manage views

### 👥 Workspace Management

* List users
* List teams
* Retrieve workspace information

### 🌐 Dashboard Interface

* Modern responsive UI
* Real-time task execution
* Chat-style interaction
* Quick action buttons
* Markdown rendering

---

## 🛠 Tech Stack

### Backend

* Python 3.14.4
* Flask
* AutoGen
* OpenRouter API
* Notion MCP
* pyngrok
* Node.js (for MCP Remote)

### Frontend

* HTML5
* CSS3
* JavaScript
* Bootstrap 5
* Font Awesome

### AI Components

* Qwen 3 Next 80B
* AutoGen Agent Framework
* OpenRouter
* MCP (Model Context Protocol)

---

## 🏗 Project Architecture

```text
User
 │
 ▼
Frontend Dashboard
 │
 ▼
Flask API
 │
 ▼
AutoGen Agent
 │
 ▼
Notion MCP Server
 │
 ▼
Notion Workspace
```

The agent receives a natural language request, selects the appropriate MCP tool, executes the action, and returns the result to the user.

---

## 📂 Project Structure

```text
Notion-Project/
│
├── agents/
│   ├── Notion_Agent.py
│   └── prompts/
│       └── prompts.py
│
├── Model/
│   └── openrouter_model.py
│
├── NOTION_MCP/
│   └── notion_mcp_server.py
│
├── Team/
│   └── team.py
│
├── templates/
│   └── notion-mcp-dashboard.html
│
├── static/
│   ├── css/
│   │   └── style.css
│   │
│   └── js/
│       └── app.js
│
├── screenshots/
│
├── main.py
├── requirements.txt
├── .env
└── README.md
```

---

## 🔧 Supported MCP Tools

The application currently supports:

* notion-search
* notion-fetch
* notion-create-pages
* notion-update-page
* notion-move-pages
* notion-duplicate-page
* notion-create-database
* notion-update-data-source
* notion-create-comment
* notion-get-comments
* notion-get-teams
* notion-get-users
* notion-create-view
* notion-update-view

---

## ⚙️ Installation

### Prerequisites

Make sure the following are installed:

* Python 3.14.4
* Node.js (required for `npx` and `mcp-remote`)
* Git

### 1. Clone Repository

```bash
git clone https://github.com/Nikhil-782/notion-mcp-dashboard.git

cd notion-mcp-dashboard
```

### 2. Install Node.js

This project uses `npx` to run the Notion MCP Remote Server.

#### Windows

```bash
winget install OpenJS.NodeJS
```

#### macOS

```bash
brew install node
```

#### Linux (Ubuntu/Debian)

```bash
sudo apt update
sudo apt install nodejs npm
```

### 3. Install Dependencies

```bash
pip install -r requirements.txt
```

### 4. Configure Environment Variables

Create a `.env` file in the project root:

```env
OPEN_ROUTER_API_KEY=your_openrouter_api_key

NOTION_TOKEN=your_notion_token

NGROK_AUTH_TOKEN=your_ngrok_auth_token
```

### Where to Get the Keys

#### OpenRouter API Key

1. Create an OpenRouter account.
2. Generate an API key.
3. Add it to `OPEN_ROUTER_API_KEY`.

#### Notion Integration Token

1. Create a Notion Integration.
2. Copy the generated integration token.
3. Add it to `NOTION_TOKEN`.
4. Share your Notion pages/databases with the integration.

#### ngrok Auth Token

1. Create an ngrok account.
2. Generate an auth token.
3. Add it to `NGROK_AUTH_TOKEN`.

### 5. Run the Application

```bash
python main.py
```

The application starts locally at:

```text
http://127.0.0.1:5000
```

An ngrok public URL is automatically generated for external access.

---

## 📡 API Endpoint

## 🩺 Health Check

### Check Backend Status

```http
GET /health
```

Response:

```json
{
  "status": "ok",
  "message": "Notion MCP Flask App is live"
}
```

This endpoint is used to verify that the Flask backend is running and accessible.

### Execute AI Task

```http
POST /run
```

Request:

```json
{
  "task": "Create a page named Project Notes"
}
```

Response:

```json
{
  "status": "success",
  "result": "Page created successfully"
}
```

---

## 💬 Example Prompts

### Page Operations

```text
Create a new page named Weekly Notes

Create a page named Project Roadmap

Duplicate the page Meeting Notes
```

### Search

```text
Search for project documentation

Find pages containing AI notes

Search my workspace for roadmap
```

### Database Operations

```text
Create a database named Tasks

Create a database named Projects

Update task database status field
```

### Workspace Information

```text
List all users

Show all teams

Get latest comments
```

---

## 🧠 How AutoGen Works

1. User enters a natural language request.
2. Flask sends the request to AutoGen.
3. AutoGen Agent analyzes the task.
4. Agent selects the appropriate Notion MCP tool.
5. Tool executes the operation.
6. Result is returned to the user.

Example:

```text
User:
Create a page named "Sprint Planning"

↓
Agent

↓
notion-create-pages

↓
Notion

↓
Result Returned
```

---

## 🎨 Frontend

The dashboard provides:

* Responsive design
* Chat interface
* Quick action buttons
* Real-time task execution
* Markdown rendering
* Modern glassmorphism UI

### Frontend Credits

The frontend UI was generated using **Lovable AI** and integrated into the project by the author.

Backend architecture, AutoGen orchestration, Flask APIs, Notion MCP integration, debugging, deployment setup, and application logic were implemented by the author.

---

## 👨‍💻 Author

### Nikhil Abotula

B.Tech Student | Python Developer | AI & Agentic AI Enthusiast

#### Skills

* Python
* Flask
* AutoGen
* OpenRouter
* MCP
* Agentic AI
* REST APIs
* Notion Integrations

GitHub: https://github.com/Nikhil-782

LinkedIn: https://www.linkedin.com/in/nikhil-abotula-7838b2307/

---