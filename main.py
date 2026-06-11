from autogen_agentchat.base import TaskResult
import asyncio
from Team.team import get_team
from flask import Flask, jsonify, request, render_template
from flask_cors import CORS
import os
from pyngrok import ngrok
from dotenv import load_dotenv
load_dotenv()

NGROK_AUTH_TOKEN=os.environ.get('NGROK_AUTH_TOKEN')
team = get_team()

async def orchestrate(task):
    async for msg in team.run_stream(task=task):
        yield msg

async def main(task):

    async for message in orchestrate(task):
        print('-' * 100)
        print(message)
        print('-' * 100)
        if isinstance(message,TaskResult):
            return message.messages[-1].content[:message.messages[-1].content.find("TERMINATE")] if message.stop_reason =="Text 'TERMINATE' mentioned" else "Limit exceeded"


app = Flask(__name__)
CORS(app)


@app.route('/')
def root():
    return render_template('notion-mcp-dashboard.html')

@app.route('/health')
def health():
    return jsonify({
        "status": "ok",
        "message": "Backend is running"
    })

@app.route('/run', methods=['POST'])
def run():
    try:
        data = request.get_json()

        task = data.get('task')

        if not task:
            return jsonify({'error': 'Missing Task'}), 400

        print(f'Got the task {task}')

        result = asyncio.run(main(task))

        return jsonify({'status': 'success', 'result': result}), 200

    except Exception as e:
        return jsonify({'status': 'error', 'result': str(e)}), 500

if __name__ == '__main__':
    port = 5000
    public_url = ngrok.connect(port)
    print(f"Public URL:{public_url} \n\n")
    app.run(port=port)