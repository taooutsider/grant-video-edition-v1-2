# Grant Handoff

Grant Video Edition V1.2 is a Codex-operated editing system, not a manual NLE timeline.

The intended workflow is:

1. Drop raw footage somewhere local.
2. Create a brief JSON from `briefs/example.brief.json`.
3. Ask Codex to act as the editor using `codex-skills/codex-video-editor/SKILL.md`.
4. Run analysis, captions, scenes, render, platform package, and validation.
5. Review the generated master, thumbnail, captions, and X/YouTube copy.

The repository includes no finished interview videos. It is the reusable editing engine and operating system behind that work.

Useful commands:

```console
npm run codex-video -- doctor
npm run codex-video -- profiles
npm run codex-video -- plan briefs/example.brief.json
npm run dev
npm run check
```

Before first real use, configure local API keys and media tools outside the repo. Do not commit `.env`, raw videos, generated renders, or private transcripts.
