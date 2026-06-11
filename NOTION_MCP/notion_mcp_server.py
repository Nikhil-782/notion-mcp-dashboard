from autogen_ext.tools.mcp import StdioServerParams, mcp_server_tools
import os
from dotenv import load_dotenv
load_dotenv()

NOTION_TOKEN=os.getenv("NOTION_TOKEN")

def get_server():

    params = StdioServerParams(
        command="npx",
        args=['-y','mcp-remote','https://mcp.notion.com/mcp'],
        env={
            "NOTION_TOKEN": NOTION_TOKEN
        },
        read_timeout_seconds=60
    )

    return params

async def get_mcp_tools(params):
    mcp_tools=await mcp_server_tools(params)
    return mcp_tools

