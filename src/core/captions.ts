import type { StudioCaption } from "./types";

const parseTimestamp = (value: string): number => {
  const match = value
    .trim()
    .match(/^(\d{2}):(\d{2}):(\d{2})[,.](\d{3})$/);

  if (!match) {
    throw new Error(`Invalid SRT timestamp: ${value}`);
  }

  const [, hours, minutes, seconds, millis] = match;
  return (
    Number(hours) * 60 * 60 * 1000 +
    Number(minutes) * 60 * 1000 +
    Number(seconds) * 1000 +
    Number(millis)
  );
};

export const parseSrtCaptions = (srt: string): StudioCaption[] => {
  return srt
    .replace(/\r/g, "")
    .split(/\n{2,}/)
    .map((block) => block.trim())
    .filter(Boolean)
    .map((block) => {
      const lines = block.split("\n").filter(Boolean);
      const timingIndex = lines.findIndex((line) => line.includes("-->"));

      if (timingIndex === -1) {
        throw new Error(`Invalid SRT block: ${block}`);
      }

      const [start, end] = lines[timingIndex].split("-->").map((part) => part.trim());
      const text = lines
        .slice(timingIndex + 1)
        .join(" ")
        .replace(/\s+/g, " ")
        .trim();
      const startMs = parseTimestamp(start);
      const endMs = parseTimestamp(end);

      if (endMs <= startMs) {
        throw new Error(
          `Invalid SRT range: end must be after start (${start} --> ${end})`,
        );
      }

      return {
        text,
        startMs,
        endMs,
        timestampMs: startMs,
        confidence: null,
      };
    });
};

export const pickActiveCaption = (
  captions: StudioCaption[],
  frame: number,
  fps: number,
): StudioCaption | null => {
  const timestampMs = (frame / fps) * 1000;
  return (
    captions.find(
      (caption) => timestampMs >= caption.startMs && timestampMs < caption.endMs,
    ) ?? null
  );
};
