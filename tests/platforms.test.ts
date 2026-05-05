import { describe, expect, it } from "vitest";
import { getPlatformProfile, listPlatformProfiles } from "../src/core/platforms";

describe("platform profiles", () => {
  it("defines X-safe and YouTube-safe export profiles", () => {
    expect(getPlatformProfile("x_portrait_safe")).toMatchObject({
      id: "x_portrait_safe",
      width: 720,
      height: 1280,
      maxDurationSeconds: 140,
      maxFileSizeMb: 512,
      captions: "burned",
    });

    expect(getPlatformProfile("youtube_short_1080")).toMatchObject({
      id: "youtube_short_1080",
      width: 1080,
      height: 1920,
      maxDurationSeconds: 180,
      captions: "burned_plus_srt",
    });

    expect(getPlatformProfile("x_wide_premium")).toMatchObject({
      id: "x_wide_premium",
      width: 1920,
      height: 1080,
      maxDurationSeconds: 14_400,
      captions: "burned",
    });

    expect(getPlatformProfile("youtube_long_4k_master")).toMatchObject({
      id: "youtube_long_4k_master",
      width: 3840,
      height: 2160,
      chapters: true,
      captions: "srt_sidecar",
    });
  });

  it("lists profiles in stable priority order", () => {
    expect(listPlatformProfiles().map((profile) => profile.id)).toEqual([
      "x_portrait_safe",
      "x_portrait_premium",
      "x_wide_premium",
      "x_square",
      "youtube_short_1080",
      "youtube_long_1080",
      "youtube_long_4k_master",
      "youtube_thumbnail_4k",
    ]);
  });
});
