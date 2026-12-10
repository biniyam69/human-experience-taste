# Human Experience & Taste

[![Agent Skills](https://img.shields.io/badge/Agent%20Skill-open%20standard-202020)](https://agentskills.io)
[![skills.sh](https://skills.sh/b/biniyam69/human-experience-taste)](https://skills.sh/biniyam69/human-experience-taste/human-experience-taste)
[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](LICENSE)

**Make the work correct. Make the experience matter.**

Human Experience & Taste (HET) is a portable Agent Skill that helps AI agents apply human-centered judgment while creating things people will see, hear, use, read, or otherwise experience.

It is for the difference between *it works* and *it feels considered*.

HET is not a claim that models literally feel passion or emotion. It is a practical method for translating human goals, context, aesthetic intent, accessibility, trust, and feedback into better creative and product decisions.

## Install

Use the open Skills CLI. It detects compatible agents and installs the same skill into their native skill directories.

~~~bash
npx skills add biniyam69/human-experience-taste --skill human-experience-taste
~~~

Choose one or more agents when prompted. Or target an agent directly:

~~~bash
# Codex
npx skills add biniyam69/human-experience-taste --skill human-experience-taste --agent codex

# Claude Code
npx skills add biniyam69/human-experience-taste --skill human-experience-taste --agent claude-code

# OpenCode
npx skills add biniyam69/human-experience-taste --skill human-experience-taste --agent opencode

# Cursor
npx skills add biniyam69/human-experience-taste --skill human-experience-taste --agent cursor
~~~

The CLI supports many additional agents. Run <code>npx skills add --help</code> for the current agent list and options. The [skills.sh directory profile](https://skills.sh/biniyam69/human-experience-taste/human-experience-taste) becomes visible after the repository is discovered through a CLI install.

### Manual installation

The canonical skill is at <code>skills/human-experience-taste/SKILL.md</code>.

| Agent | Project skill directory |
| --- | --- |
| Codex | <code>.agents/skills/human-experience-taste/</code> |
| Claude Code | <code>.claude/skills/human-experience-taste/</code> |
| OpenCode | <code>.opencode/skills/human-experience-taste/</code> |

Copy the complete <code>human-experience-taste</code> directory, not just the Markdown file, so its references and tools remain available.

## What it changes

Without HET, an agent can optimize for a completed task: a working page, a valid image, a correct model, or a technically sound message.

With HET, the agent also asks:

- Who will experience this, and in what situation?
- What should the person understand, feel, or be able to do?
- What would make the result feel clear, trustworthy, coherent, and intentional?
- What is the weakest part of the experience?
- Can I inspect the actual artifact, not just my description of it?
- What is worth refining, and what should I leave alone?

## The method

1. **Understand** the audience, job, context, stakes, and constraints.
2. **Set an experience direction**: intended feeling, qualities, and things to avoid.
3. **Create with judgment** throughout the task, not only at the end.
4. **Experience the artifact** from the audience's point of view using available tools.
5. **Refine the highest-impact friction** until the acceptance criteria are met.
6. **Hand off honestly** with remaining limitations and the evidence actually checked.

The skill includes a review rubric, creative-domain guidance, an optional taste-profile template, and a small dependency-free scorecard utility.

## Works across creative and product work

- Websites, apps, interfaces, and workflows
- Images, illustration, video, and animation
- 3D models, CAD concepts, and physical-product experiences
- Writing, documentation, presentations, and communication
- Audio, learning experiences, and customer journeys

## Taste is contextual

HET does not impose one universal visual style or emotional tone. A medical form, a game, a scientific instrument, and a children's story should not share the same aesthetic defaults.

It distinguishes:
- **Stated preferences**: directly supplied by the user.
- **Contextual requirements**: inferred from the audience, task, environment, and domain.
- **Working hypotheses**: tentative choices that should be tested rather than treated as facts.

A project taste profile is optional. The agent should only persist one when doing so is useful and authorized by the user or the project's conventions.

## Evaluate an artifact

Copy <code>examples/scorecard.json</code>, add evidence for each rating, and run:

~~~bash
node scripts/scorecard.mjs examples/scorecard.json
~~~

Ratings help structure judgment; they are not objective measurements of beauty, emotion, or human preference. Do not use a numeric score as a substitute for user research or accessibility testing.

## Try the showcase

Open <code>website/index.html</code> locally, or visit the [live GitHub Pages showcase](https://biniyam69.github.io/human-experience-taste/). The showcase includes an interactive experience brief, the HET review dimensions, an original visual study, and a procedural 3D object built for this project.

## Project structure

~~~text
skills/human-experience-taste/
  SKILL.md
  references/
    experience-rubric.md
    creative-workflows.md
    taste-profile.template.json
scripts/
  scorecard.mjs
  create-taste-object.py
examples/
  scorecard.json
website/
  index.html
  styles.css
  app.js
  assets/
  models/
~~~

## Contributing

We welcome examples, evaluations, translations, domain-specific improvements, and real before/after demonstrations. See [CONTRIBUTING.md](CONTRIBUTING.md) and [SECURITY.md](SECURITY.md).

## License

MIT. See [LICENSE](LICENSE).
