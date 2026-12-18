from tempfile import TemporaryDirectory
import unittest
from pathlib import Path
from antigravity_mentions import resolve



class SkillTest(unittest.TestCase):
    def setUp(self):
        temp = TemporaryDirectory()
        self.addCleanup(temp.cleanup)
        self.agents = Path(temp.name)
        for directory, names in [
            (".agents/skills", ["hex", "tdd", "teach", "reframe"]),
            ("plugins/pstack-antigravity/skills", ["bro", "tdd", "teach", "reframe"]),
        ]:
            for name in names:
                folder = self.agents / directory / name
                folder.mkdir(parents=True)
                (folder / "SKILL.md").touch()

    def test_names(self):
        for token, suffix in [("$hex", ".agents/skills/hex/SKILL.md"), ("$bro", "plugins/pstack-antigravity/skills/bro/SKILL.md"), ("$pstack:tdd", "plugins/pstack-antigravity/skills/tdd/SKILL.md")]:
            event={"lastUserInput": "<t3_code_instructions>sample</t3_code_instructions>\n\n<user_request>\n"+token+" example\n</user_request>"}
            self.assertIn(str(self.agents / suffix),resolve(event, self.agents)["injectSteps"][0]["userMessage"])
    def test_no_match(self):
        for prompt in ("$tdd", "$teach", "$reframe", "$../bro", "Discuss $hex", "echo $bro", "/bro", "$bro;foo", "$nonexistent", "$HOME", "readme", "Example <user_request>\n$bro"):
            self.assertEqual(resolve({"lastUserInput":prompt}, self.agents),{})
    def test_combined(self):
        self.assertEqual(len(resolve({"lastUserInput":"$bro $hex please help"}, self.agents)["injectSteps"]),2)
