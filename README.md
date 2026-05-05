# Grant Video Edition V1.2

Codex-powered video editing studio for creator interviews, captions, covers, platform packages, and documentary-style layouts.

This repository is a clean handoff version of the video system built inside Codex. It contains the editor engine, Remotion compositions, command-line workflow, quality gates, documentation, tests, and a curated Codex skill bundle. It intentionally does not include previously edited videos, raw footage, render outputs, transcripts from real jobs, or private operator media.

## What This Gives You

- Programmatic video editing in Codex using TypeScript, Remotion, FFmpeg, and Python media tooling.
- Caption and subtitle workflows for burned captions and SRT sidecars.
- Platform packages for X and YouTube with profile validation.
- Cover and thumbnail generation patterns.
- Documentary-style wide layout components.
- Quality gates for duration, codec, resolution, aspect ratio, and platform fit.
- Reusable Codex skills for editing, social copy, transcription, voiceover, Sora, OpenStoryline, screenshot review, and browser/layout QA.

## Quick Start

```console
npm i
npm run check
npm run codex-video -- doctor
npm run codex-video -- profiles
```

Optional Python media stack:

```console
uv venv --python /opt/homebrew/bin/python3.11 .venv-video
uv pip install --python .venv-video/bin/python -r requirements-video.txt
```

Plan a job without copying media:

```console
npm run codex-video -- plan briefs/example.brief.json
```

Initialize a real job:

```console
npm run codex-video -- init briefs/my-video.brief.json
```

Core workflow:

```console
npm run codex-video -- analyze <job-id>
npm run codex-video -- transcribe <job-id> en
npm run codex-video -- scenes <job-id>
npm run codex-video -- render <job-id>
npm run codex-video -- package-x <job-id>
npm run codex-video -- package-youtube <job-id>
```

Start Remotion Studio:

```console
npm run dev
```

## Repository Map

- `src/core/`: job, brief, media, captions, platform, license, and QA logic.
- `src/remotion/`: visual templates for video, covers, and documentary layouts.
- `codex-skills/`: curated local skills that tell Codex how to behave as an editor.
- `docs/`: operating system, workflow, research, and handoff notes.
- `briefs/`: reusable job brief examples.
- `jobs/example/`: metadata-only example job.
- `tests/`: validation suite for the editing engine.

## Included Skills

The `codex-skills/` folder mirrors the skills used to operate this editor:

- `codex-video-editor`
- `create-social-content`
- `human-crypto-x-writing`
- `openstoryline-install`
- `openstoryline-use`
- `transcribe`
- `speech`
- `sora`
- `screenshot`
- `doc`
- `pdf`
- `playwright`
- `frontend-skill`

These are included as portable instructions and helper scripts. Any live API keys, local model endpoints, paid media accounts, or private content libraries must be configured outside the repository.

## Privacy Boundary

This gift repo excludes:

- edited Q1/Q2/Q3 videos
- raw interview footage
- render outputs
- generated previews from real videos
- real transcripts and captions
- private wallet, trading, mining, or execution skills
- local machine-specific media paths

## License

MIT for this repository's original code and docs. Third-party dependencies and mirrored skills may carry their own licenses where included.
