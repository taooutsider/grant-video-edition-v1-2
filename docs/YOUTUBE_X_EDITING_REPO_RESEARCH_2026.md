# YouTube And X Editing Repository Research 2026

Research date: 2026-05-05.

Goal: identify modern open-source repositories, skills, platform specs, and workflow structures that can make Codex Video Studio reliable for X-first publishing and high-quality YouTube publishing.

## Executive Decision

Our best direction is not to replace our Remotion studio with a single external project. The strongest setup is a hybrid:

- Keep Remotion as the programmable render engine.
- Add a platform profile layer for `x`, `x_premium`, `youtube_short`, and `youtube_long`.
- Borrow workflow ideas from VidPipe, OpenShorts, FireRed-OpenStoryline, Remotion Superpowers, Vanta, OpenReel Video, ClipsAI, and CutAgent.
- Add strict export gates before anything is considered publish-ready.

For X, reliability and speed matter most: native-looking 9:16 clips, burned captions, first-frame cover strategy, low failure rate, and file sizes that upload cleanly.

For YouTube, quality control is stricter: high-bitrate master exports, correct thumbnails, title/description/chapter package, audio loudness checks, frame sampling, caption QA, and a final approval pass.

## Platform Specs To Encode Into The Studio

### X Standard Post Profile

Sources:

- https://help.x.com/en/using-x/x-videos
- https://docs.x.com/x-api/media/quickstart/best-practices
- https://help.x.com/en/using-x/media-studio-faqs

Key constraints:

- Standard non-Premium upload: up to 140 seconds and 512 MB.
- Premium web upload: up to 4 hours at 1080p and up to 16 GB.
- X API recommendations: H.264 High Profile, AAC LC, 30 or 60 fps, portrait 720x1280, square 720x720, landscape 1280x720, minimum video bitrate 5000 kbps, audio 128 kbps.
- Advanced API constraints include max 60 fps, 1:1 pixel aspect ratio, YUV 4:2:0 pixel format, progressive scan, no open GOP, AAC LC mono/stereo.
- X Media Studio allows custom video thumbnails, but the thumbnail aspect ratio should match the video aspect ratio.
- X timelines autoplay video, so the first 1-2 seconds must work with sound off.

Recommended local profiles:

- `x_portrait_safe`: 720x1280, H.264 High Profile, AAC LC 48 kHz, 30 fps, target 5-8 Mbps, max 140s, max 512 MB.
- `x_portrait_premium`: 1080x1920, H.264 High Profile, AAC LC 48 kHz, 30 or 60 fps, max according to Premium upload path, separate QA.
- `x_square`: 720x720 for quote-post or feed-native clips when square is strategically better.

X editing implications:

- Burn captions by default because many users watch muted.
- Put key text inside conservative safe zones.
- Use a strong visual first frame because custom thumbnails may not be available in all posting paths.
- Keep direct CTA text short; the post copy can carry nuance.
- Avoid tiny UI/text. X mobile compression and feed scale punish thin typography.

### YouTube Shorts Profile

Sources:

- https://support.google.com/youtube/answer/15424877
- https://support.google.com/youtube/answer/1722171

Key constraints:

- Square or vertical videos up to three minutes uploaded after October 15, 2024 are categorized as Shorts.
- Shorts up to three minutes can be uploaded through YouTube app and Studio.
- Shorts over one minute with active Content ID claims can be blocked globally.
- YouTube recommends MP4, H.264, progressive scan, High Profile, closed GOP, 4:2:0, same frame rate as source, AAC-LC/Opus/Eclipsa audio, 48 kHz.

Recommended local profile:

- `youtube_short_1080`: 1080x1920, H.264 High Profile, AAC LC 48 kHz, 30 or 60 fps, high-quality VBR, max 180s.

YouTube Shorts editing implications:

- Keep a 0-2s hook with immediate context.
- Use captions, but cleaner and less frantic than TikTok if the topic is premium/technical.
- For Shorts above 60s, be extra strict with music license and Content ID risk.
- Export an SRT sidecar even when captions are burned, so metadata/package is complete.

### YouTube Long-Form Profile

Sources:

- https://support.google.com/youtube/answer/1722171
- https://support.google.com/youtube/answer/72431

Key constraints:

- Standard YouTube desktop aspect ratio is 16:9.
- Recommended SDR bitrates: 1080p 8 Mbps at standard frame rate or 12 Mbps high frame rate; 2160p 35-45 Mbps standard or 53-68 Mbps high frame rate.
- Audio bitrate recommendations include stereo 384 kbps.
- Custom thumbnails should use 16:9, JPG/GIF/PNG, minimum width 640, and current YouTube Help recommends uploading as large as possible, with 3840x2160 listed on the current page. Mobile upload limits are lower than desktop limits.
- For vertical videos with 16:9 custom thumbnails, YouTube may replace the custom thumbnail with an auto-generated 4:5 thumbnail on some surfaces.

Recommended local profiles:

- `youtube_long_1080`: 1920x1080, H.264 High Profile, AAC LC 48 kHz, 30 or 60 fps, 12-20 Mbps target for clean uploads.
- `youtube_long_4k_master`: 3840x2160, H.264 or high-quality intermediate when appropriate, 35-68 Mbps target depending on frame rate.
- `youtube_thumbnail`: export both 3840x2160 and 1280x720 variants, 16:9, JPG/PNG, sharp mobile readability, no tiny text.

YouTube editing implications:

- Longer retention matters more than pure first-second aggression.
- QA must include audio loudness, chapters, subtitle file, thumbnail legibility, title/description package, and sampled-frame checks.
- For high-stakes uploads, render a master, inspect, then platform-specific encode.

## Repository Ranking

### Tier A - Highest Value For Our Studio

#### FireRed-OpenStoryline

Link: https://github.com/FireRedTeam/FireRed-OpenStoryline

Why it matters: it is an AI video editing agent designed around intention-driven directing, planning, tool orchestration, human-in-the-loop editing, and reusable Style Skills. It explicitly ships Claude Code Skills and documents Codex-compatible installation through the Skills CLI.

Useful structures to extract:

- Style Skills for consistent creator identity.
- Agent workflow for natural-language direction into concrete edits.
- Human-in-the-loop review checkpoints.
- Editing as a planned story structure, not just effects.

Adoption path:

- Do not replace our stack.
- Study and optionally install the skills in a sandbox.
- Create our own `codex-video-editor` skill style guide for Victor's videos.

Risk:

- Heavier system than we need at first. We should borrow the structure before depending on it.

#### VidPipe

Link: https://github.com/htekdev/vidpipe

Why it matters: it is the best found reference for multi-platform creator workflow including YouTube and X. It has ingestion, transcription, silence removal, captions, caption burn, shorts, medium clips, chapters, summaries, social media posts, queue building, and a review app with platform tabs including X/Twitter and YouTube.

Useful structures to extract:

- Stage-based pipeline with skip/failure tolerance.
- JSONL progress events.
- Platform-tailored social post generation.
- Review app idea: approve/reject with keyboard shortcuts.
- Chapter generation for YouTube.
- Separate short posts and medium clip posts.

Adoption path:

- Mirror its stage model in our job schema.
- Add `jobs/<id>/queue/` with platform packages.
- Add `progress.jsonl` for long Codex runs.

Risk:

- We should inspect license and dependencies before copying code. Workflow ideas are safe to adapt.

#### OpenShorts

Link: https://github.com/mutonby/openshorts

Why it matters: strongest YouTube-focused product reference. It combines clip generation, AI Shorts, and a YouTube Studio with thumbnails, titles, descriptions, chapters, and direct publishing.

Useful structures to extract:

- YouTube Studio package: thumbnail, title variants, description, chapter timestamps.
- Clip generator pipeline: yt-dlp/local upload, faster-whisper, PySceneDetect, Gemini moment selection, FFmpeg cutting, subject tracking, subtitles, hook overlays.
- Dual reframing modes: face tracking and blurred background.
- Gallery/metadata idea for produced assets.

Adoption path:

- Add our own `youtube-package.json`.
- Build thumbnail/title/description generators around our brand.
- Add scene detection and subject-aware crop later.

Risk:

- Uses many paid external APIs. We should keep local/offline alternatives where possible.

#### Remotion Superpowers

Link: https://github.com/DojoCodingLabs/remotion-superpowers

Why it matters: closest plugin-style reference to our current Remotion approach. It includes commands for creating videos/shorts, adding captions, transitions, image/video generation, transcription, and review loops.

Useful structures to extract:

- Command taxonomy: create video, create short, add captions, add transitions, review video.
- Production rules for captions, animation presets, 3D, visual effects, and CI/CD rendering.
- Review loop: render, review, fix, repeat.
- Short-form presets for TikTok/Reels/YouTube Shorts.

Adoption path:

- Use as a command and skill design reference.
- Implement equivalent `npm run codex-video -- ...` commands in our studio.

Risk:

- It is Claude Code plugin oriented. Direct Codex installation may not be clean, but the ideas are compatible.

#### Vanta

Link: https://github.com/itsjwill/vanta

Why it matters: Remotion-based AI video engine reference with animated captions, timeline, transitions, motion graphics, image editing, and vector graphics.

Useful structures to extract:

- Caption preset model for TikTok/YouTube/Reels/Karaoke.
- Timeline JSON that maps to Remotion sequences.
- Multi-track concepts: video, audio, image, text.
- 100+ transition/effect catalog idea.

Adoption path:

- Add `timeline.json` as a first-class job artifact.
- Add caption style presets beyond our first `emphasis` style.

Risk:

- Large scope. Extract patterns, not whole app.

### Tier B - Strong Specialist References

#### OpenReel Video

Link: https://github.com/Augani/openreel-video

Why it matters: modern browser-based CapCut-style editor using React, TypeScript, WebCodecs, and WebGPU. It has timeline editing, keyframes, transitions, video effects, text animations, karaoke subtitles, beat detection, audio ducking, noise reduction, color grading, LUTs, and export presets.

Useful structures to extract:

- Professional timeline and effect taxonomy.
- Text animation menu.
- Audio ducking and beat marker concepts.
- Color grading/LUT support.
- Export preset UI logic.

Adoption path:

- Use as a UI/product reference if we build a local review interface.
- Borrow the feature checklist for our non-UI pipeline.

Risk:

- Browser editor complexity is high; not necessary for the first Codex-operated phase.

#### VideoSOS

Link: https://github.com/timoncool/videosos

Why it matters: open-source AI video production UI with multi-track timeline, 16:9/9:16/1:1 aspect ratios, AI image/video/music/voice models, FFmpeg.wasm, and Remotion.

Useful structures to extract:

- Aspect-ratio project switching.
- Cost tracking per generated asset.
- AI provider/model registry.
- Browser-side timeline ideas.

Adoption path:

- Add `cost.json` and `asset-provenance.json` for every job.
- Use the model registry idea if we add external media generation.

Risk:

- Many AI generation paths depend on paid providers.

#### ClipsAI

Link: https://github.com/ClipsAI/clipsai

Why it matters: focused library for turning long audio-centric videos into clips and resizing 16:9 to 9:16 with speaker-aware reframing.

Useful structures to extract:

- Transcript-driven clip finding.
- Speaker-focused aspect ratio conversion.
- Python API adapter for long interviews/podcasts.

Adoption path:

- Add optional `clipsai` adapter for long-form recordings.
- Use with WhisperX transcripts.

Risk:

- Best for narrative/audio-centric content, not every video type.

#### SupoClip

Link: https://github.com/FujiwaraChoki/supoclip

Why it matters: self-hostable OpusClip-style alternative. It focuses on AI clip generation, captions, virality scoring, brand templates, and no watermark/vendor lock-in.

Useful structures to extract:

- Virality scoring language.
- Brand templates.
- Long video to multiple short clips workflow.

Adoption path:

- Study scoring and UX.
- Do not adopt as dependency until inspected locally.

Risk:

- Requires external transcription/LLM providers in its documented setup.

#### YouTube Thumbnail Generator

Link: https://github.com/preangelleo/youtube-thumbnail-generator

Why it matters: small MIT reference for CLI/API thumbnail generation with text optimization, flexible layouts, backgrounds, fonts, and 1280x720 output.

Useful structures to extract:

- CLI arguments for thumbnails.
- Batch endpoint idea.
- AI text optimization endpoint.
- Smart line-breaking and font sizing.

Adoption path:

- Build our own thumbnail generator inside Remotion, but borrow CLI/API ergonomics.

Risk:

- Low stars/small project. Use only as a focused reference.

#### Revideo

Link: https://github.com/redotvideo/revideo

Why it matters: open-source framework for programmatic video editing, TypeScript templates, API rendering, and real-time browser preview.

Useful structures to extract:

- Dynamic template/API render pattern.
- Interactive preview architecture.

Adoption path:

- Keep Remotion as primary. Revideo is a reference for future API/editor architecture.

Risk:

- Parallel engine creates unnecessary fragmentation now.

### Tier C - Watchlist / Optional

#### VectCutAPI

Link: https://github.com/sun-guannan/VectCutAPI

Why it matters: agent-facing editing API/Skills with subtitles, illustrations, PiP, voiceovers, filters, and bulk production.

Use:

- Study API interface design for agent editing.

Risk:

- Cloud/API dependency. Not ideal as our core because we want local control.

#### OpenMontage

Link: https://github.com/calesthio/OpenMontage

Why it matters: broad agentic video production system with many pipelines and agent skills.

Use:

- Reference for capability registry, QA checks, and reference-video analysis.

Risk:

- AGPL-3.0. Treat as architecture reference unless we explicitly accept license obligations.

#### OpenReel / OpenCut / Twick-Style Editors

Use:

- Product/UI inspiration for future manual review.

Risk:

- We do not want to become a full GUI editor before our Codex-operated pipeline is excellent.

## Structures We Should Add To Codex Video Studio

### 1. Platform Profiles

Add a typed config file:

```json
{
  "x_portrait_safe": {
    "width": 720,
    "height": 1280,
    "fps": 30,
    "videoCodec": "h264",
    "audioCodec": "aac_lc",
    "maxDurationSeconds": 140,
    "maxFileSizeMb": 512,
    "captions": "burned"
  },
  "youtube_short_1080": {
    "width": 1080,
    "height": 1920,
    "fps": 30,
    "maxDurationSeconds": 180,
    "captions": "burned_plus_srt"
  },
  "youtube_long_4k_master": {
    "width": 3840,
    "height": 2160,
    "fps": "source",
    "thumbnailVariants": ["3840x2160", "1280x720"],
    "chapters": true,
    "captions": "srt_sidecar"
  }
}
```

### 2. Job Artifacts

Each job should produce:

- `brief.json`
- `analysis/media.json`
- `analysis/transcript.words.json`
- `analysis/scenes.json`
- `analysis/audio-energy.json`
- `edit-plan.json`
- `timeline.json`
- `platforms/x/post.md`
- `platforms/x/export.mp4`
- `platforms/x/qa.json`
- `platforms/youtube/short.mp4`
- `platforms/youtube/long.mp4`
- `platforms/youtube/thumbnail-3840x2160.png`
- `platforms/youtube/thumbnail-1280x720.jpg`
- `platforms/youtube/title-options.json`
- `platforms/youtube/description.md`
- `platforms/youtube/chapters.txt`
- `platforms/youtube/captions.srt`
- `license-manifest.json`
- `progress.jsonl`

### 3. Quality Gates

Before delivery:

- ffprobe validation against platform profile.
- File size check.
- Duration check.
- Pixel format / progressive scan / audio codec check.
- Sampled frame contact sheet.
- First-frame inspection for X.
- Caption readability check.
- No text outside safe zones.
- Loudness normalization check.
- SRT sidecar validation for YouTube.
- Thumbnail mobile-legibility check.
- License manifest complete for all music/SFX/stock assets.

### 4. Editorial Rules

For X:

- Hook must be visually understandable in the first 1-2 seconds.
- Captions are burned by default.
- Avoid long intros.
- Prefer one clear idea per clip.
- Use a strong first frame instead of relying on custom thumbnail support.
- Favor 35-95 second clips unless the content earns longer duration.

For YouTube Shorts:

- 0-2s hook.
- Keep central subject and captions within vertical safe zones.
- Treat anything above 60s as higher Content ID risk if music is involved.
- Export SRT and description package.

For YouTube long-form:

- Build retention structure: promise, context, sections, payoff.
- Export chapters.
- Thumbnail/title must be designed together.
- Run a sampled-frame and audio QA pass.
- Prefer high-quality master and platform encode rather than a single compressed output.

## Integration Backlog

1. Add platform profiles and ffprobe export validator.
2. Add `timeline.json` and `edit-plan.json` schemas inspired by VidPipe, Vanta, and CutAgent.
3. Add X-safe export command: `codex-video export-x <job-id>`.
4. Add YouTube package command: `codex-video package-youtube <job-id>`.
5. Add thumbnail variants using Remotion stills.
6. Add SRT sidecar generation and validation.
7. Add scene detection through PySceneDetect.
8. Add audio energy/beat detection through Essentia or a lighter first-pass tool.
9. Add progress JSONL events.
10. Add first-frame/thumbnail QA contact sheets.
11. Add an optional review UI later, borrowing VidPipe/OpenReel patterns.

## Recommended Next Move

Build the platform profiles and QA gates before installing any big external system. This makes the studio safer immediately for both X and YouTube. After that, we can selectively integrate:

- FireRed-style local editing skill for Victor's content voice.
- VidPipe-style job stages and platform packages.
- Vanta-style timeline/caption presets.
- OpenShorts-style YouTube title/thumbnail/description package.

