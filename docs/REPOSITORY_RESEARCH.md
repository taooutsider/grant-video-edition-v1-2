# Repository Research: Video Editing Skill Stack

Research goal: find open-source repositories and toolchains that work well with a Codex-operated video studio. Compatibility means the tool can be driven by files, CLI commands, TypeScript/Python modules, Remotion components, FFmpeg commands, or agent-readable instructions.

## Shortlist

### 1. OpenMontage

Link: https://github.com/calesthio/OpenMontage

Why it matters: It is explicitly built for agentic video production and says it works with Codex. It has pipeline definitions, agent guides, Remotion and HyperFrames runtimes, FFmpeg post-production, word-level subtitles, stock footage ingestion and QA checks.

Best use for us: Study its project architecture, pipeline manifests, agent guide, QA stages, provider registry, and Remotion/HyperFrames split. Do not merge wholesale because it is large and AGPL-licensed; use as reference unless we intentionally accept that license boundary.

Priority: Very high as architectural reference.

### 2. ButterCut

Link: https://buttercut.io/  
Repo from site: https://github.com/barefootford/buttercut

Why it matters: ButterCut is built around an AI coding assistant acting like an editor. It uses libraries, transcript analysis, visual analysis, roughcut planning and exports timelines to Final Cut, Premiere, and DaVinci Resolve.

Best use for us: Borrow the editorial workflow: ask sharper questions, build a library from raw footage, plan roughcuts before rendering, cut at word-level timing, export timeline formats later if you want to finish in a pro editor.

Priority: Very high as editorial workflow reference.

### 3. Remotion

Link: https://github.com/remotion-dev/remotion

Why it matters: It is the core programmatic video framework for React. Our studio is already built on it. It gives reusable React components, fast iteration, frame-accurate animation, video rendering and an ecosystem for captions/templates.

Best use for us: Keep as the rendering backbone for captions, covers, layouts, branded templates and format-specific compositions.

Priority: Already adopted.

### 4. Remotion Templates by React Video Editor

Link: https://github.com/reactvideoeditor/remotion-templates

Why it matters: It has a library of free Remotion components across charts, text, content animation and visual effects. The components are self-contained React/Remotion patterns.

Best use for us: Use as a pattern library for kinetic text, title cards, charts, animated lists, comparison scenes and branded social layouts.

Priority: High for visual polish.

### 5. WhisperX

Link: https://github.com/m-bain/whisperX

Why it matters: WhisperX adds word-level timestamps, forced alignment and speaker diarization on top of Whisper-style transcription. Word-level timing is what makes karaoke captions and tight cuts feel professional.

Best use for us: Add a `transcribe:whisperx` adapter beside the current local Whisper fallback. Use JSON word timings for animated captions and transcript-based cut suggestions.

Priority: High for captions and word-level cutting.

### 6. Auto-Editor

Link: https://github.com/WyattBlue/auto-editor

Why it matters: It is a mature CLI for automatic video/audio editing based on loudness, motion and manual cut/add ranges. It can export to Premiere, Resolve, Final Cut, Kdenlive, ShotCut and clip sequences.

Best use for us: Add a non-destructive "cut proposal" command that suggests dead-space removal and pacing trims. Keep human/Codex editorial judgment on top.

Priority: High for rough cuts and silence trimming.

### 7. Vanta

Link: https://github.com/itsjwill/vanta

Why it matters: It is a Remotion-based AI video engine that aggregates many local/open tools for captions, transitions, timeline, image editing, background removal and motion graphics.

Best use for us: Mine individual integrations and caption/style ideas, not the full project. Its scope is broad enough to be noisy for our creator-first pipeline.

Priority: Medium-high as component/integration reference.

### 8. OpenCut

Link: https://github.com/OpenCut-app/OpenCut

Why it matters: It is a large open-source CapCut-style editor for web/desktop/mobile, with TypeScript, Rust/WASM core, timeline, effects and local-first privacy goals.

Best use for us: Reference only when we start building a manual UI/timeline. Too heavy for the current Codex-operated pipeline.

Priority: Medium for later UI/editor surface.

### 9. Twick

Link: https://github.com/ncounterspecialist/twick

Why it matters: React video editor SDK with timeline, canvas, drag-and-drop editing, AI captions and MP4 export.

Best use for us: Useful for UI ideas, but watch the license terms before any productized reuse. Good candidate for later editor interface research.

Priority: Medium, license-sensitive.

### 10. React Video Editor Open Source Edition

Link: https://github.com/reactvideoeditor/free-react-video-editor

Why it matters: A simple browser-based editor using Next.js, Tailwind and Remotion with timeline clips, text overlays and preview.

Best use for us: Small reference for a minimal future dashboard/editor UI.

Priority: Medium-low.

### 11. Satori

Link: https://github.com/vercel/satori

Why it matters: Converts JSX/HTML-like layouts to SVG, commonly used for Open Graph/social cards. Good deterministic image generation for covers when we do not need AI imagery.

Best use for us: Build deterministic cover/capa variants from title, hook, frame and brand tokens. Remotion stills already cover this, but Satori can be faster for pure image outputs.

Priority: Medium for covers/thumbnails.

### 12. ffmpeg.wasm

Link: https://github.com/ffmpegwasm/ffmpeg.wasm

Why it matters: Browser/WebAssembly FFmpeg. Useful if we later want local-browser editing without shell FFmpeg.

Best use for us: Defer. Native FFmpeg is stronger for the Codex CLI pipeline.

Priority: Low now, useful later for browser-only workflows.

## Recommended Adoption Order

1. Keep Remotion as the render engine and improve our template library.
2. Add `@remotion/captions` and a word-level caption type.
3. Add WhisperX adapter for word timestamps, with current Whisper as fallback.
4. Add Auto-Editor adapter for silence/motion cut proposals.
5. Study ButterCut's library/roughcut workflow and mirror the useful briefing questions.
6. Study OpenMontage's pipeline/QA architecture and copy concepts, not code.
7. Build deterministic cover variants with Remotion stills first; evaluate Satori only if covers become a separate high-volume asset pipeline.
8. Delay OpenCut/Twick/manual timeline work until our Codex-operated pipeline reliably ships finished videos.

## What Not To Do Yet

- Do not clone a huge editor and try to become CapCut immediately.
- Do not let UI work slow down the first real editing jobs.
- Do not adopt AGPL/Sustainable Use/license-sensitive code directly without a deliberate license decision.
- Do not replace FFmpeg/Remotion with browser-only tools while we are operating locally inside Codex.
