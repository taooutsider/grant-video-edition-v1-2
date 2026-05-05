import { describe, expect, it } from "vitest";
import { parseFfprobeMetadata } from "../src/core/media";

describe("media metadata", () => {
  it("extracts duration, dimensions, audio and fps from ffprobe JSON", () => {
    const metadata = parseFfprobeMetadata({
      streams: [
        {
          codec_type: "video",
          codec_name: "h264",
          width: 1920,
          height: 1080,
          avg_frame_rate: "30000/1001",
          pix_fmt: "yuv420p",
          field_order: "progressive",
        },
        {
          codec_type: "audio",
          codec_name: "aac",
        },
      ],
      format: {
        duration: "12.345",
        size: "12345678",
        bit_rate: "2000000",
      },
    });

    expect(metadata).toEqual({
      durationSeconds: 12.345,
      width: 1920,
      height: 1080,
      fps: 29.97,
      hasAudio: true,
      videoCodec: "h264",
      audioCodec: "aac",
      sizeBytes: 12345678,
      bitRate: 2000000,
      pixelFormat: "yuv420p",
      scanType: "progressive",
    });
  });

  it("uses nulls when optional ffprobe fields are unavailable", () => {
    const metadata = parseFfprobeMetadata({
      streams: [],
      format: {},
    });

    expect(metadata.width).toBeNull();
    expect(metadata.height).toBeNull();
    expect(metadata.fps).toBeNull();
    expect(metadata.hasAudio).toBe(false);
    expect(metadata.pixelFormat).toBeNull();
    expect(metadata.scanType).toBeNull();
  });
});
