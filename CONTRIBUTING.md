# Contributing

Thanks for helping make Human Experience & Taste more useful, portable, and grounded in real human needs.

## Good contributions

- Improve the core workflow without making it tool-specific.
- Add examples for a creative or product domain.
- Improve the scoring guidance and evidence standards.
- Add translations that preserve meaning and cultural nuance.
- Share before/after artifacts with permission from their creators.
- Report compatibility issues with an agent or the Skills CLI.

## Principles

1. Keep the canonical skill in skills/human-experience-taste.
2. Keep the core instructions concise; put detailed material in references.
3. Prefer evidence-based guidance over aesthetic absolutes.
4. Keep accessibility, safety, truthfulness, privacy, and user agency central.
5. Do not imply that agents literally experience emotion.
6. Avoid hidden telemetry, network calls, and unnecessary dependencies.
7. Explain why a change improves a real human experience.

## Before opening a pull request

Run:

~~~bash
npm test
npm run validate:skill
npm run review:example
~~~

Describe the audience and scenario your change addresses, the expected impact, and what you tested. Screenshots or examples are welcome when they do not expose private information.
