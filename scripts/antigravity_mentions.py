"""Resolve leading T3 skill tokens using local canonical sources. Never execute prompt text."""
import json
import re
import sys
from pathlib import Path

def resolve(event, agents):
    text = event.get("lastUserInput", "")
    if text.startswith(("<USER_REQUEST>\n<t3_code_instructions>", "<t3_code_instructions>", "<user_request>\n")) and "<user_request>\n" in text:
        text = text.split("<user_request>\n", 1)[1].split("</user_request>", 1)[0]
    text = text.removeprefix("<USER_REQUEST>\n").strip()
    if not text.startswith("$"):
        return {}
    registry = agents / ".agents/skills"
    bundle = agents / "plugins/pstack-antigravity/skills"
    steps = []
    for token in text.split():
        if not re.fullmatch(r"\$(?:pstack:)?[a-z0-9][a-z0-9-]*", token):
            break
        name = token[1:].removeprefix("pstack:")
        path = bundle / name / "SKILL.md"
        standalone = registry / name / "SKILL.md"
        if token == "$hex":
            path = standalone
        elif not token.startswith("$pstack:") and standalone.exists():
            break
        if not path.is_file():
            break
        steps.append({"userMessage": f"T3 selected skill {token}. Read {path} with read_file and apply it within the user's request."})
    return {"injectSteps": steps} if steps else {}

if __name__ == "__main__":
    event=json.load(sys.stdin)
    result=resolve(event, Path(__file__).resolve().parents[1])
    print(json.dumps(result))
