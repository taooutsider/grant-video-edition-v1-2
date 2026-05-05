import path from "node:path";
import { describe, expect, it } from "vitest";
import { createPlatformPackagePlan } from "../src/core/platform-package";

describe("platform package plan", () => {
  it("creates predictable X and YouTube artifact paths", () => {
    const plan = createPlatformPackagePlan("/studio/jobs/demo", "demo");

    expect(plan.x).toMatchObject({
      postMarkdownPath: path.join("/studio/jobs/demo", "platforms", "x", "post.md"),
      exportPath: path.join("/studio/jobs/demo", "platforms", "x", "demo-x.mp4"),
      qaPath: path.join("/studio/jobs/demo", "platforms", "x", "qa.json"),
    });

    expect(plan.youtube).toMatchObject({
      shortExportPath: path.join(
        "/studio/jobs/demo",
        "platforms",
        "youtube",
        "demo-short.mp4",
      ),
      longExportPath: path.join(
        "/studio/jobs/demo",
        "platforms",
        "youtube",
        "demo-long.mp4",
      ),
      thumbnail4kPath: path.join(
        "/studio/jobs/demo",
        "platforms",
        "youtube",
        "thumbnail-3840x2160.png",
      ),
      captionsSrtPath: path.join(
        "/studio/jobs/demo",
        "platforms",
        "youtube",
        "captions.srt",
      ),
    });
  });
});
