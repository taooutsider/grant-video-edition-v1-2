# Additional Creator Resources 2026

Research date: 2026-05-05.

Scope: useful resources not fully covered in the first skill-stack pass: royalty-free / openly licensed music and sounds, transitions, beat-sync, editing dynamics, timeline/EDL structure, scene detection, and production QA.

## Important Music Licensing Note

"No copyright" is usually the wrong phrase. For professional publishing, treat music/sounds as one of:

- public domain / CC0
- Creative Commons with attribution
- royalty-free under a platform-specific license
- paid commercial sync/license
- generated audio with explicit commercial terms

Our pipeline should save `license.json` beside every downloaded track/sound with source URL, creator, license, attribution text, download date and platform terms. This protects us from future Content ID disputes.

## Royalty-Free / Open Audio Sources

### Free To Use API

Link: https://freetouse.com/api

Why useful: no API key, no account, stream/download endpoints, real-artist royalty-free music. Good for quickly finding background tracks.

Caution: free use has conditions; commercial use can require a paid license. Always store license metadata.

Use in our repo:

- `music:search --source freetouse --mood cinematic --duration 60`
- `music:download <track-id>`

### Pixabay API

Link: https://pixabay.com/api/docs/

Why useful: royalty-free images and videos via API; Pixabay also has music and sound effects on the site. It is strong for B-roll and background visuals.

Caution: API docs mainly expose image/video search. Music/SFX access may need site/manual or a wrapper; Content ID false claims can still happen, so keep license files.

Use in our repo:

- stock video search for B-roll
- cover backgrounds
- fallback SFX/manual assets

### Freesound API

Link: https://freesound.org/docs/api/

Why useful: huge searchable sound library with metadata, packs, similar-sound search and automatically extracted audio descriptors. Excellent for whooshes, hits, ambience, UI sounds and texture.

Caution: licenses vary by sound. Filter for CC0 or attribution-compatible licenses only.

Use in our repo:

- `sfx:search --license cc0 --query "cinematic whoosh"`
- transition sound effects
- ambient beds
- sound design layers

### Jamendo API

Link: https://developer.jamendo.com/v3.0/docs

Why useful: programmatic access to a large music catalog with tracks, artists, albums, playlists, radios and charts. Good discovery engine for creator videos.

Caution: distinguish listening/free-use rights from commercial synchronization/licensing rights.

Use in our repo:

- music discovery
- mood/genre playlists
- metadata-rich music selection

### Openverse API

Link: https://docs.openverse.org/api/reference/made_with_ov.html

Why useful: broad Creative Commons/public-domain search across images and audio. Good for openly licensed fallback assets and attribution generation.

Caution: Openverse itself says license accuracy must be verified per work.

Use in our repo:

- attribution-aware search
- public-domain/CC audio and images
- license manifests

### Lots of Sounds

Link: https://www.lotsofsounds.com/

Why useful: simple REST API designed for agents, with CC0 royalty-free sounds, whooshes, impacts, ambience, UI sounds, and music loops.

Caution: API access is paid after browsing. Good if we want reliable SFX without manual hunting.

Use in our repo:

- premium SFX provider adapter
- transition sound library
- repeatable sound-design search

## Transitions And Motion

### @remotion/transitions

Link: https://www.remotion.dev/docs/transitions

Why useful: official Remotion transition package. Includes `TransitionSeries`, timings, fade, slide, wipe, flip, clock wipe, iris, zoom blur, zoom in/out and audio transitions.

Use in our repo:

- install as first transition dependency
- create transition presets: `clean-cut`, `subtle-push`, `glitch-hit`, `chapter-wipe`

### Remotion Bits

Link: https://remotion-bits.dev/

Why useful: open-source Remotion component kit with animated text, particle system and motion primitives. Strong for high-quality typography and animated creator layouts.

Use in our repo:

- kinetic text
- word/line stagger
- particles/confetti/signal effects
- reusable entry/exit animation primitives

### AutoTransition

Link: https://github.com/Yaojie-Shen/AutoTransition

Why useful: academic transition recommendation project and dataset. Not an immediate dependency, but useful for thinking about when to use cuts vs dissolves vs wipes based on visual/audio context.

Use in our repo:

- editorial rules for transition recommendation
- future ML/reference dataset ideas

## Editing Structure / Timeline / EDL

### CutAgent

Link: https://github.com/DaKev/cutagent

Why useful: very aligned with Codex. It is an agent-first FFmpeg library with structured JSON output, declarative EDL, scene/silence/beat detection, crossfades, speed control, crop/resize, audio mix, loudness normalization, lower thirds and structured recovery hints.

Use in our repo:

- either integrate as Python dependency or mirror its EDL concepts
- make our internal edit plans machine-readable
- add dry-run validation before rendering

Recommended internal direction:

```json
{
  "version": "1.0",
  "inputs": ["source.mp4", "music.mp3"],
  "operations": [
    {"op": "trim", "source": "$input.0", "start": "00:00:02.0", "end": "00:00:45.0"},
    {"op": "normalize", "source": "$0", "target_lufs": -14},
    {"op": "music_mix", "source": "$1", "music": "$input.1", "ducking": true}
  ],
  "output": {"path": "final.mp4"}
}
```

### ffmpeg-edl

Link: https://github.com/kcsry/ffmpeg-edl

Why useful: simple TSV edit decision list for splitting/transcoding with FFmpeg. Less modern than CutAgent, but useful as a minimal human-editable format.

Use in our repo:

- simple cut list import/export
- spreadsheet-friendly edits

### LosslessCut

Link: https://github.com/mifi/lossless-cut

Why useful: open-source lossless trimming/splitting workflow. Useful for understanding how to preserve quality when making rough selects.

Use in our repo:

- future manual review/selection companion
- lossless pre-trim strategy

## Beat Sync, Audio Energy And Dynamic Editing

### PySceneDetect

Link: https://www.scenedetect.com/

Why useful: latest release v0.7 on 2026-05-03; detects shot changes, fast cuts and fades, can export scene lists and split with FFmpeg. Essential for understanding existing footage before cutting.

Use in our repo:

- `scenes:detect`
- generate keyframe contact sheets
- avoid cuts in the middle of scene action
- find visual rhythm and source-shot boundaries

### Essentia

Link: https://essentia.upf.edu/ and https://github.com/MTG/essentia

Why useful: mature open-source audio/music analysis library. Useful for BPM, beats, onset detection, key, loudness and audio descriptors.

Use in our repo:

- music BPM/beat grid
- cut-to-beat suggestions
- energy curve for dynamic zooms and captions

### Beat2Cut

Link: https://beat2cut.com/en/

Why useful: browser tool for local scene detection, beat detection and FCPXML export. It validates the workflow: detect shots + detect beats + export timeline markers.

Use in our repo:

- reference UX for beat/scene review
- FCPXML marker export idea

### Audio Offline Analysis

Link: https://github.com/kessoning/Audio-Offline-Analysis

Why useful: Python beat detection and sound-reactive animation. Good reference for generating energy curves that Remotion can consume.

Use in our repo:

- `audio:analyze`
- JSON amplitude/beat markers for Remotion animation

## Dynamics And Editorial Rules To Encode

### Short-Form Dynamics

- Hook appears visually in first 0.5-2.0 seconds.
- Cut dead air but preserve thought continuity.
- Use punch-ins on emotional or high-certainty words.
- Use caption emphasis only on the word/phrase that carries the point.
- Add B-roll only when it clarifies or resets attention, not as decoration.
- Use transition sounds sparingly: whoosh/hit only when visual movement justifies it.
- Normalize speech around `-14 LUFS` for social exports; keep peaks under safe ceiling.

### Transition Rules

- Talking-head continuity: cut, punch-in, subtle push, no flashy wipes.
- Chapter change: short title card, slide/wipe, or ambient whoosh.
- Data/chart moment: clean wipe or reveal.
- Dramatic reveal: zoom blur, light leak or hit sound, but only once per segment.
- Fast montage: cut to beats first; transitions only when visual mismatch is too harsh.

### Music Rules

- Prefer instrumental loops for voice-heavy clips.
- Duck music under speech automatically.
- Store license metadata.
- Keep a local `music_library/` with approved tracks to avoid re-clearing every time.
- Track Content ID claims and avoid recurring problem sources.

## Recommended Backlog Additions

1. `assets/music-library.json`: local approved track database.
2. `music:search`, `music:add`, `music:license` CLI commands.
3. `sfx:search`, `sfx:add-transition-hit` CLI commands.
4. `scenes:detect` using PySceneDetect.
5. `audio:analyze` using Essentia or a lightweight beat detector.
6. `edl:validate` and `edl:execute` inspired by CutAgent.
7. `motion:transition-pack` using `@remotion/transitions`.
8. `qa:license-report` before final delivery.

## Initial Integration Priority

1. Install `@remotion/transitions`.
2. Add `CutAgent` research adapter or internal EDL schema.
3. Add PySceneDetect for scene boundary reports.
4. Add Freesound/Openverse/FreeToUse source adapters with license manifests.
5. Add local approved music/SFX database.
6. Add audio energy JSON for Remotion animations.
