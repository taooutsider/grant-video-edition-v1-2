# Codex Editor Operating System

Updated: 2026-05-05.

This is the operating map for using Codex Video Studio as Victor's editor for X and YouTube.

## Readiness Stack

Installed in the project:

- Remotion 4.0.457
- `@remotion/transitions`, `@remotion/captions`, `@remotion/sfx`, `@remotion/media-utils`
- FFmpeg and FFprobe from Homebrew
- Python 3.11 venv at `.venv-video`
- CutAgent 0.5.0
- PySceneDetect 0.7
- WhisperX 3.8.5
- Essentia 2.1 beta6 dev
- OpenStoryline Codex skills mirrored in `codex-skills/openstoryline-install` and `codex-skills/openstoryline-use`
- Local operating skill mirrored in `codex-skills/codex-video-editor`

Note: newly installed Codex skills are picked up automatically in new Codex sessions. In this session, their instructions were read directly and folded into this operating map.

## When To Use What

### Reviewing A Bad Edit

Use:

- `ffprobe`
- `quality-gates`
- sampled frames / contact sheet
- caption review
- platform profile comparison
- audio/loudness inspection

Goal: diagnose what is broken before remaking anything: pacing, hook, framing, captions, first frame, audio, export settings, platform mismatch.

Command starter:

```bash
npm run codex-video -- route review_bad_edit x
npm run codex-video -- validate <job-id> x_portrait_safe <bad-edit.mp4>
```

### X-First Videos

Use:

- `x_portrait_safe` for standard upload
- `x_portrait_premium` only if Premium upload is confirmed
- burned captions
- first-frame inspection
- license manifest for music/SFX

Default export:

```bash
npm run codex-video -- export-x <job-id> safe
```

### YouTube Shorts

Use:

- `youtube_short_1080`
- burned captions plus SRT sidecar
- license manifest
- stronger QA than X because Content ID and retention penalties hurt more

Default export:

```bash
npm run codex-video -- export-youtube-short <job-id>
npm run codex-video -- package-youtube <job-id>
```

### YouTube Long-Form

Use:

- `youtube_long_1080` or `youtube_long_4k_master`
- chapters
- SRT sidecar
- title options
- description
- thumbnail variants
- high-quality master and platform encode

### Cuts, Scenes And Timing

Use:

- PySceneDetect for shot boundaries and pacing structure
- CutAgent for EDL, structured trim/split/concat/resize/normalize operations
- WhisperX for transcript-based cuts
- Essentia for beat/onset/BPM/energy-guided cuts

### Captions

Use:

- WhisperX when word timing matters
- SRT import when the user provides captions
- Remotion captions for animated/burned captions
- clean/subtle style for authority content
- karaoke/emphasis only when rhythm supports it

### Music And SFX

Use:

- license manifest for every non-original audio asset
- Freesound/Openverse/FreeToUse/Jamendo/Pixabay research as source references
- Essentia for beat and energy analysis
- Remotion SFX only when it supports a transition or visual emphasis

No audio asset is considered publish-ready without source URL, creator, license, attribution, download date, and commercial-use status.

## Commands

```bash
npm run codex-video -- doctor
npm run codex-video -- profiles
npm run codex-video -- init <brief.json>
npm run codex-video -- analyze <job-id>
npm run codex-video -- scenes <job-id>
npm run codex-video -- transcribe-whisperx <job-id> pt
npm run codex-video -- init-license <job-id>
npm run codex-video -- package-x <job-id>
npm run codex-video -- package-youtube <job-id>
npm run codex-video -- validate <job-id> <profile-id> <media-path>
```

## Current First-Scope Recommendation

For a badly edited video, start with review, not remake:

1. Import/create a job from the source and the bad edit.
2. Probe the bad edit.
3. Validate it against X and/or YouTube target profile.
4. Inspect first frame, sampled frames, captions, audio, pacing.
5. Produce a diagnosis with fixes.
6. Rebuild the edit only after we know what failed.
