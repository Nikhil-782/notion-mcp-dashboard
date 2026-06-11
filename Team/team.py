from autogen_agentchat.teams import RoundRobinGroupChat
from autogen_agentchat.conditions import TextMentionTermination
from agents.Notion_Agent import get_agent
def get_team():
    agent = get_agent()
    team = RoundRobinGroupChat(
        participants=[agent],
        max_turns=10,
        termination_condition=TextMentionTermination('TERMINATE')
    )

    return team