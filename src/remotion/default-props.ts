import type { StudioRenderProps } from "../core/types";

export const defaultRenderProps: StudioRenderProps = {
  jobId: "preview",
  title: "Codex Video Studio",
  hook: "Transform raw creator footage into sharp finished edits.",
  cta: "Ready for the next cut.",
  brand: "tao-outsider",
  captionStyle: "emphasis",
  videoSrc: "",
  captions: [
    {
      text: "A strong first line gives the edit momentum.",
      startMs: 500,
      endMs: 2600,
      timestampMs: 500,
      confidence: null,
    },
    {
      text: "Then captions, layout and pacing do the heavy lifting.",
      startMs: 2800,
      endMs: 5400,
      timestampMs: 2800,
      confidence: null,
    },
  ],
  durationSeconds: 8,
  startAtSeconds: 0,
  endAtSeconds: null,
};
