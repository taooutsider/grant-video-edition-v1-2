# Modern Creator Skill Stack 2026

Research date: 2026-05-05.

Goal: give Codex Video Studio the practical capabilities used by strong short-form creators and modern AI-assisted editors: fast hooks, tight cuts, face-aware vertical framing, word-level captions, high-CTR covers, reusable brand memory, QA loops, and publish-ready packages.

## What "Compatible With Codex" Means

A tool is compatible when Codex can operate it through at least one of these:

- CLI command
- TypeScript/Python API
- Remotion component
- FFmpeg filter/pipeline
- MCP server
- Markdown skill / slash command / AGENTS-style guide
- Deterministic file outputs that can be inspected and iterated

## Tier 1: Adopt First

### Podcli / PodStack

Link: https://github.com/nmbrthirteen/podcli

Why it matters: strongest match for our creator workflow. It combines CLI, Web UI, MCP tools, Whisper/speaker detection, face tracking, caption styles, hardware encoding, clip scoring, thumbnail briefs, title formulas, descriptions, publishing checklist, retrospective workflow, and a creator knowledge base.

Extract for our studio:

- `.podcli/knowledge` style brand memory
- score clips using transcript + creator rules
- branded/hormozi/karaoke/subtle caption styles
- face/speaker-aware crop
- title, description, thumbnail, publish checklist stages
- duplicate prevention via episode database

Use as: architecture and workflow reference; optionally external CLI adapter.

### WhisperX

Link: https://github.com/m-bain/whisperX

Why it matters: word-level timestamps and diarization are foundational for professional captions, karaoke highlights, speaker-aware cuts, and precise rough cuts.

Extract for our studio:

- `transcribe:whisperx` command
- word-level JSON schema
- optional diarization when there are multiple speakers
- sentence/segment grouping for readable subtitles

Use as: dependency/adapter.

### Auto-Editor

Link: https://github.com/WyattBlue/auto-editor

Why it matters: proven CLI for first-pass silence/motion cuts. It can export to Premiere, Resolve, Final Cut, ShotCut, Kdenlive, clip sequences, and its own timelines.

Extract for our studio:

- `cuts:suggest` command
- silence and motion thresholds
- margin controls for natural pacing
- timeline export for future pro-editor handoff

Use as: dependency/adapter.

### Remotion Templates

Link: https://github.com/reactvideoeditor/remotion-templates

Why it matters: 81 self-contained Remotion components for effects and animation, MIT licensed. This is the fastest way to grow our motion/design library without inventing every caption/title/chart treatment.

Extract for our studio:

- kinetic text presets
- scene transitions
- animated stats/cards
- reusable layout components

Use as: source of MIT patterns/components.

### Auto Captions

Link: https://github.com/nikhil-reddy05/auto-captions

Why it matters: small, focused MIT repo for per-word timestamps, ASS subtitles, FFmpeg burn-in, pop effects, outlines, margins, shadows and karaoke-style highlights.

Extract for our studio:

- ASS generation logic
- caption styling knobs
- FFmpeg burn-in validation

Use as: focused reference or dependency snippets if license-compatible.

## Tier 2: Study And Selectively Borrow

### OpenMontage

Link: https://github.com/calesthio/OpenMontage

Why it matters: broadest agentic video production system found. It has Codex-facing docs, `.claude`/`.agents` skills, pipeline definitions, Remotion, HyperFrames, FFmpeg post-production, tool registry, QA checks, provider selection, cost estimates and reference-video analysis.

Important caution: AGPL-3.0. Use as architecture reference unless we deliberately accept license obligations.

Extract for our studio:

- pipeline manifest model
- tool capability registry
- self-review checklist: ffprobe, sampled frames, subtitle checks, audio level checks
- honest provider selection/cost logs
- reference video analysis workflow

Use as: reference only for now.

### ButterCut

Link: https://github.com/barefootford/buttercut

Why it matters: explicitly "Edit Video with Claude Code." Its key idea is a video library that indexes footage with audio and visual transcripts, then lets the agent create rough cuts and export timelines.

Extract for our studio:

- media library concept
- visual transcripts
- rough-cut planning before render
- future timeline export to Final Cut/Premiere/DaVinci

Use as: editorial workflow reference.

### VidPipe

Link: https://github.com/htekdev/vidpipe

Why it matters: modern CLI with an agent pipeline: ingestion, word-level transcription, silence removal, captions, caption burn, shorts, medium clips, chapters, social posts, blog, schedule queue, progress JSONL, and specialized agents.

Extract for our studio:

- structured JSONL progress events
- stage-level skip/failure tolerance
- word-level transcript adjusted after silence removal
- chapters in JSON/Markdown/YouTube/FFmetadata
- review app concept

Use as: architecture reference; possible CLI inspiration.

### OpenReels

Link: https://github.com/tsensei/OpenReels

Why it matters: TypeScript + Remotion one-command pipeline for publish-ready vertical shorts: research, script, voiceover, visuals, music, captions, transitions, AI critique.

Extract for our studio:

- scene pipeline in TypeScript
- AI critic/re-run loop
- per-archetype themes
- animated caption styles

Use as: reference for faceless/explainer videos later.

### Remotion Superpowers

Link: https://github.com/DojoCodingLabs/remotion-superpowers

Why it matters: Claude Code plugin with commands for full video production, short-form video, stock footage, AI images/video clips, voiceover, music, transcription, captions, transitions, footage analysis and review loop.

Extract for our studio:

- command taxonomy
- review loop prompts
- asset generation workflow
- transition and caption rules

Use as: skill/command reference; not directly installable in Codex as-is.

### Claude Code Video Toolkit

Link: https://github.com/digitalsamba/claude-code-video-toolkit

Why it matters: large Claude Code video workspace with skills, templates, brand profiles, project lifecycle, transitions, voiceover, AI music, demo recording, image/video generation and scene review.

Extract for our studio:

- brand profile schema
- project lifecycle: planning -> assets -> review -> audio -> editing -> rendering -> complete
- scene review command structure
- transitions library ideas

Use as: reference for project management and skill design.

## Tier 3: Feature-Specific References

### ClipsAI

Link: https://github.com/ClipsAI/clipsai

Why it matters: MIT Python library for transcript-based clipping and resizing 16:9 to 9:16 with speaker-focused reframing.

Use for: clip finder and resize algorithms.

### Autocrop Vertical

Link: https://github.com/kamilstanuch/Autocrop-vertical

Why it matters: YOLOv8 + PySceneDetect + OpenCV + FFmpeg pipeline for content-aware 9:16 conversion.

Use for: face/person-aware vertical crop plans, especially when input footage is horizontal.

### FrameIt

Link: https://github.com/edspencer/frameit

Why it matters: lightweight MIT image generator for thumbnails, title cards and OG/social images built with Astro, React, TypeScript and Tailwind.

Use for: deterministic cover/capa generation patterns.

### Short Video Maker

Link: https://github.com/gyoridavid/short-video-maker

Why it matters: MCP + REST server for text-to-short workflows: Kokoro TTS, Whisper captions, Pexels background videos, music, Remotion assembly.

Use for: MCP server design and faceless short generation reference.

### MaxAzure Video Editing Skill

Link: https://github.com/maxazure/video-editing-skill

Why it matters: OpenClaw skill for talk/vlog videos. It includes sentence splitting, filler removal, subtitles, karaoke highlights, automatic covers, B-roll replacement, overlays, end cards, BGM mixing, speed variants, media library and Remotion voiceover generation.

Use for: skill structure and FFmpeg/Python pipeline ideas. Good reference for "creator talking head" videos.

### Frame / Cover / Thumbnail Skills

Links:

- https://github.com/edspencer/frameit
- https://github.com/coltonbatts/LOCAL_LOU/archive/main.zip#remotion-thumbnail
- https://github.com/openclaw/skills/tree/main/skills/eftalyurtseven/youtube-thumbnail-generation

Use for: cover experimentation, expression cutout libraries, A/B variants and CTR-oriented thumbnail prompt patterns.

## Capabilities We Should Build As Our Own Skills

### 1. `creator-intake`

Inputs raw video, extracts metadata, frames, transcript, speaker info, visual notes and quality warnings.

Inspired by: ButterCut, VidPipe, OpenMontage.

### 2. `word-captions-pro`

Generates word-level captions, groups them into readable beats, supports styles: clean, karaoke, hormozi, documentary, premium-tech.

Inspired by: WhisperX, Auto Captions, Podcli.

### 3. `shorts-cut-director`

Finds candidate clips from long videos with scores for hook, clarity, standalone value, controversy/curiosity, and retention risk.

Inspired by: Podcli, ClipsAI, VidPipe.

### 4. `smart-reframe`

Creates vertical crop plans from horizontal or multi-speaker footage using face/person/speaker awareness.

Inspired by: Podcli, ClipsAI, Autocrop Vertical.

### 5. `cover-art-director`

Creates deterministic and AI-assisted cover variants: title hierarchy, face cutout, frame background, brand system, mobile legibility, A/B variants.

Inspired by: FrameIt, Remotion stills, thumbnail-generation skills.

### 6. `layout-motion-polish`

Adds punch-ins, zooms, sidebars, stat cards, B-roll windows, transitions, lower thirds and branded motion.

Inspired by: Remotion Templates, DigitalSamba toolkit, Remotion Superpowers.

### 7. `creator-publish-pack`

Produces title options, description, hashtags, pinned comment, upload checklist, first-24-hours checklist and retrospective template.

Inspired by: PodStack, VidPipe.

### 8. `render-qa`

Runs final checks: ffprobe, sampled frames, caption overlap, audio LUFS/peaks, duration, file size, platform format, missing media, first-frame readability.

Inspired by: OpenMontage and VidPipe progress/QA patterns.

## Recommended Implementation Order For Our Repo

1. Add `WhisperX` adapter and word-level caption schema.
2. Add ASS subtitle generator and Remotion word-highlighting renderer.
3. Add Auto-Editor adapter for cut proposals.
4. Add smart crop plan command using ClipsAI or Autocrop Vertical patterns.
5. Add 5 cover presets and batch cover generation.
6. Add creator knowledge base: brand voice, banned words, title formulas, thumbnail rules, content pillars.
7. Add clip scoring and publish package.
8. Add render QA reports and progress JSONL.

## License Notes

- MIT-friendly: Podcli, Remotion Templates, Auto Captions, ClipsAI, FrameIt, OpenReels, DigitalSamba toolkit, MaxAzure skill.
- Public domain/Unlicense: Auto-Editor.
- License caution: OpenMontage is AGPL-3.0; use as reference unless intentionally adopting license obligations.
- Non-commercial caution: ClippedAI is CC BY-NC 4.0; do not copy code for commercial workflows.
