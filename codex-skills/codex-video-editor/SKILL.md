---
name: codex-video-editor
description: Use for Victor's Codex Video Studio work: reviewing bad edits, cutting creator videos, captions, X/YouTube exports, thumbnails, platform QA, music/SFX licensing, and deciding when to use Remotion, FFmpeg, CutAgent, PySceneDetect, WhisperX, Essentia, image generation, OpenStoryline, and platform packaging.
---

# Codex Video Editor

Use this skill for work in this repository or in a derived Codex video studio.

## Operating Rule

Act as the editor, not just a code assistant. Always move from brief to assets, edit plan, render/package, QA, and recommendation.

## Tool Selection

- **Bad edit review**: use `ffprobe`, quality gates, sampled frames/contact sheet, caption review, audio/loudness check, and platform profile comparison before proposing changes.
- **X-first clip**: use `x_portrait_safe` unless Victor confirms Premium upload. Burn captions, inspect first frame, keep text mobile-legible, validate duration/file size/codecs.
- **YouTube Shorts**: use `youtube_short_1080`, burned captions plus SRT sidecar, strict music/license check, and no weak first 2 seconds.
- **YouTube long-form**: use high-quality master profile, chapters, SRT, title/description package, thumbnail variants, audio QA, and sampled-frame review.
- **Precise cuts / EDL**: use CutAgent when the task needs structured trims, split/concat, resize/crop, loudness normalization, beat/silence analysis, or dry-run validation.
- **Scene boundaries**: use PySceneDetect before cutting long footage or judging pacing.
- **Captions**: use WhisperX for word-level timestamps or diarization-ready transcripts; use Remotion captions for animated/burned presentation.
- **Music rhythm**: use Essentia when cuts should follow BPM, beats, onsets, energy, mood, or loudness.
- **Transitions/motion**: use Remotion transitions and SFX only when they serve comprehension or pacing. Prefer clean cuts for authority content.
- **Thumbnails/covers**: use Remotion stills and image generation when the cover needs a designed concept, face/background composite, or YouTube variants.
- **Narrative/style skills**: use OpenStoryline as a reference when an edit needs stronger story structure, human-in-the-loop style rules, or reusable creator identity.

## Default Workflow

1. Confirm available source/edit files.
2. Run `npm run codex-video -- doctor` if tool readiness is uncertain.
3. Run `analyze`, scene/transcript steps as needed, then create an edit diagnosis.
4. Choose platform profile before rendering.
5. Render/export/package through `npm run codex-video -- ...`.
6. Run `validate` and license checks before calling the result ready.
7. Report concrete issues, edits made, QA evidence, and next recommendation.

## Important Commands

```bash
npm run codex-video -- doctor
npm run codex-video -- profiles
npm run codex-video -- route review_bad_edit x
npm run codex-video -- analyze <job-id>
npm run codex-video -- scenes <job-id>
npm run codex-video -- transcribe-whisperx <job-id> pt
npm run codex-video -- export-x <job-id> safe
npm run codex-video -- export-youtube-short <job-id>
npm run codex-video -- validate <job-id> x_portrait_safe <file.mp4>
npm run codex-video -- init-license <job-id>
npm run codex-video -- package-x <job-id>
npm run codex-video -- package-youtube <job-id>
```

## Non-Negotiables

- Do not treat a platform export as ready until validation passes or the remaining issues are explicitly named.
- Do not use external music/SFX/stock without a license manifest entry.
- Do not rely on a thumbnail alone for X; the first frame must work in-feed.
- Do not over-style captions if the content needs authority and clarity.
- Preserve what works in a bad edit before rebuilding it.
