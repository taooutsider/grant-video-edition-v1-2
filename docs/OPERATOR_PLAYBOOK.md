# Operator Playbook

This studio is built for a Codex-operated editing flow. The human supplies intent and raw footage; Codex turns that into a reproducible job.

## Brief Fields

- `title`: main title for the edit and cover.
- `source`: absolute path to the raw video or audio/video file.
- `hook`: first-screen idea, opening line, or title support.
- `cta`: final lower-third call to action.
- `formats`: start with `["vertical"]`; add `square` and `wide` after templates exist.
- `captionStyle`: `emphasis`, `clean`, or `karaoke`.
- `brand`: `tao-outsider`, `personal`, or `neutral`.
- `startAtSeconds` / `endAtSeconds`: optional trim range.

## What Codex Should Do Per Video

1. Inspect media with `ffprobe`.
2. Create or update a brief.
3. Initialize a job.
4. Transcribe or import captions.
5. Adjust hook/title/caption density.
6. Render cover still.
7. Render video.
8. Extract 3-5 QA frames.
9. Report output paths and any recommended refinements.

## Initial Editorial Rules

- Make the first 2 seconds obvious.
- Keep captions high contrast and low-third.
- Prefer one strong idea per short.
- Do not cover faces with captions.
- Preserve natural speaking rhythm unless the user asks for aggressive pacing.
- For TAO/Bittensor content, prioritize clarity, signal and authority over hype.
