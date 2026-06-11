from autogen_ext.models.openai import OpenAIChatCompletionClient
import os
from dotenv import load_dotenv
load_dotenv()
OPEN_ROUTER_API_KEY=os.getenv("OPEN_ROUTER_API_KEY")

def get_model():
    model = OpenAIChatCompletionClient(
        base_url="https://openrouter.ai/api/v1",
        model="qwen/qwen3-next-80b-a3b-instruct-2509",
        api_key=OPEN_ROUTER_API_KEY,
        model_info={
            "family": "deepseek",
            "vision": True,
            "function_calling": True,
            "json_output": False,
            "structured_output": False
        }
    )

    return model