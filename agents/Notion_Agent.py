from autogen_agentchat.agents import AssistantAgent
from Model.openrouter_model import get_model
from agents.prompts.prompts import SYSTEM_MESSAGE
from NOTION_MCP.notion_mcp_server import get_server,get_mcp_tools
import asyncio

params=get_server()
def get_agent():
    agent = AssistantAgent(
            name='Notion_Agent',
            system_message=SYSTEM_MESSAGE,
            model_client=get_model(),
            tools=asyncio.run(get_mcp_tools(params)),
            reflect_on_tool_use=True
        )

    return agent