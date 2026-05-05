import { describe, expect, it } from "vitest";
import { recommendResourcesForTask } from "../src/core/editor-router";

describe("editor resource router", () => {
  it("routes bad edit reviews to QA, transcript and frame-inspection tools", () => {
    const recommendation = recommendResourcesForTask({
      task: "review_bad_edit",
      targetPlatform: "x",
      hasSourceVideo: true,
      hasExistingEdit: true,
      needsCaptions: true,
      needsThumbnail: false,
      longForm: false,
    });

    expect(recommendation.primaryResources).toEqual([
      "ffprobe",
      "quality-gates",
      "frame-contact-sheet",
      "caption-review",
      "x-platform-profile",
    ]);
  });

  it("routes YouTube packaging to title, thumbnail, chapters and strict QA", () => {
    const recommendation = recommendResourcesForTask({
      task: "package_for_publish",
      targetPlatform: "youtube",
      hasSourceVideo: true,
      hasExistingEdit: false,
      needsCaptions: true,
      needsThumbnail: true,
      longForm: true,
    });

    expect(recommendation.primaryResources).toContain("youtube-platform-profile");
    expect(recommendation.primaryResources).toContain("thumbnail-generator");
    expect(recommendation.primaryResources).toContain("chapter-builder");
    expect(recommendation.primaryResources).toContain("license-manifest");
  });
});
