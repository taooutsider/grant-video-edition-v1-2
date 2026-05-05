# Codex Video Studio Workflow

## 1. Create A Brief

Copy `briefs/example.brief.json`, change `source`, `title`, `hook`, and `cta`.

## 2. Initialize A Job

```bash
npm run codex-video -- init briefs/my-video.brief.json
```

This creates `jobs/<job-id>/`, copies the source video into job assets, and mirrors it into `public/assets/<job-id>/` for Remotion.

## 3. Analyze Media

```bash
npm run codex-video -- analyze <job-id>
```

This writes `metadata.json` and updates `render-props.json` with the detected duration.

## 4. Add Captions

Use local Whisper:

```bash
npm run codex-video -- transcribe <job-id> pt
```

Or import an existing SRT:

```bash
npm run codex-video -- import-srt <job-id> path/to/captions.srt
```

## 5. Preview And Render

```bash
npm run dev
npm run codex-video -- cover <job-id>
npm run codex-video -- render <job-id>
```

Outputs land in `jobs/<job-id>/renders/`.
