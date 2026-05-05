import { describe, expect, it } from "vitest";
import type { MediaMetadata } from "../src/core/media";
import { getPlatformProfile } from "../src/core/platforms";
import { validateMediaAgainstProfile } from "../src/core/quality-gates";

const baseMetadata: MediaMetadata = {
  durationSeconds: 92,
  width: 720,
  height: 1280,
  fps: 30,
  hasAudio: true,
  videoCodec: "h264",
  audioCodec: "aac",
  sizeBytes: 120 * 1024 * 1024,
  bitRate: 6_000_000,
  pixelFormat: "yuv420p",
  scanType: "progressive",
};

describe("quality gates", () => {
  it("passes clean media for the X portrait-safe profile", () => {
    const report = validateMediaAgainstProfile(
      baseMetadata,
      getPlatformProfile("x_portrait_safe"),
    );

    expect(report.passed).toBe(true);
    expect(report.issues).toEqual([]);
  });

  it("flags platform-breaking export problems", () => {
    const report = validateMediaAgainstProfile(
      {
        ...baseMetadata,
        durationSeconds: 181,
        width: 1080,
        height: 1920,
        sizeBytes: 700 * 1024 * 1024,
        fps: 120,
        videoCodec: "hevc",
        audioCodec: "mp3",
        pixelFormat: "yuv444p",
        scanType: "interlaced",
      },
      getPlatformProfile("x_portrait_safe"),
    );

    expect(report.passed).toBe(false);
    expect(report.issues.map((issue) => issue.code)).toEqual([
      "DIMENSIONS_MISMATCH",
      "DURATION_TOO_LONG",
      "FILE_TOO_LARGE",
      "FPS_TOO_HIGH",
      "VIDEO_CODEC_UNSUPPORTED",
      "AUDIO_CODEC_UNSUPPORTED",
      "PIXEL_FORMAT_UNSUPPORTED",
      "SCAN_TYPE_UNSUPPORTED",
    ]);
  });
});
