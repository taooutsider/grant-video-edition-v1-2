import { execFileSync } from "node:child_process";

export type MediaMetadata = {
  durationSeconds: number | null;
  width: number | null;
  height: number | null;
  fps: number | null;
  hasAudio: boolean;
  videoCodec: string | null;
  audioCodec: string | null;
  sizeBytes: number | null;
  bitRate: number | null;
  pixelFormat: string | null;
  scanType: string | null;
};

type FfprobeStream = {
  codec_type?: string;
  codec_name?: string;
  width?: number;
  height?: number;
  avg_frame_rate?: string;
  r_frame_rate?: string;
  pix_fmt?: string;
  field_order?: string;
};

type FfprobeFormat = {
  duration?: string;
  size?: string;
  bit_rate?: string;
};

type FfprobePayload = {
  streams?: FfprobeStream[];
  format?: FfprobeFormat;
};

const parseNumber = (value: string | undefined): number | null => {
  if (!value) {
    return null;
  }

  const number = Number(value);
  return Number.isFinite(number) ? number : null;
};

const parseFrameRate = (value: string | undefined): number | null => {
  if (!value || value === "0/0") {
    return null;
  }

  const [numerator, denominator] = value.split("/").map(Number);
  if (!denominator) {
    return Number.isFinite(numerator) ? numerator : null;
  }

  return Number((numerator / denominator).toFixed(2));
};

const parseScanType = (fieldOrder: string | undefined): string | null => {
  if (!fieldOrder || fieldOrder === "unknown") {
    return null;
  }

  return fieldOrder === "progressive" ? "progressive" : "interlaced";
};

export const parseFfprobeMetadata = (payload: FfprobePayload): MediaMetadata => {
  const streams = payload.streams ?? [];
  const video = streams.find((stream) => stream.codec_type === "video");
  const audio = streams.find((stream) => stream.codec_type === "audio");
  const format = payload.format ?? {};

  return {
    durationSeconds: parseNumber(format.duration),
    width: video?.width ?? null,
    height: video?.height ?? null,
    fps: parseFrameRate(video?.avg_frame_rate ?? video?.r_frame_rate),
    hasAudio: Boolean(audio),
    videoCodec: video?.codec_name ?? null,
    audioCodec: audio?.codec_name ?? null,
    sizeBytes: parseNumber(format.size),
    bitRate: parseNumber(format.bit_rate),
    pixelFormat: video?.pix_fmt ?? null,
    scanType: parseScanType(video?.field_order),
  };
};

export const probeMedia = (sourcePath: string): MediaMetadata => {
  const output = execFileSync(
    "ffprobe",
    [
      "-v",
      "quiet",
      "-print_format",
      "json",
      "-show_format",
      "-show_streams",
      sourcePath,
    ],
    { encoding: "utf8" },
  );

  return parseFfprobeMetadata(JSON.parse(output) as FfprobePayload);
};
