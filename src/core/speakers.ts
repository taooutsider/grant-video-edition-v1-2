import type { SpeakerSegment } from "./types";

export const findActiveSpeaker = (
  segments: SpeakerSegment[] | undefined,
  timestampMs: number,
): SpeakerSegment | null => {
  return (
    segments?.find(
      (segment) => timestampMs >= segment.startMs && timestampMs < segment.endMs,
    ) ?? null
  );
};
