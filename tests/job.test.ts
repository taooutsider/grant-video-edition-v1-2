import path from "node:path";
import { describe, expect, it } from "vitest";
import { createJobPlan } from "../src/core/job";
import { parseBrief } from "../src/core/brief";

describe("job planning", () => {
  it("maps a brief to deterministic workspace paths and render props", () => {
    const root = "/studio";
    const brief = parseBrief({
      id: "demo-job",
      title: "Demo Job",
      source: "/tmp/demo clip.mp4",
      hook: "The first three seconds matter",
      cta: "Follow for more",
    });

    const plan = createJobPlan(root, brief);

    expect(plan.jobDir).toBe(path.join(root, "jobs", "demo-job"));
    expect(plan.assetPath).toBe(
      path.join(root, "jobs", "demo-job", "assets", "source.mp4"),
    );
    expect(plan.publicAssetPath).toBe(
      path.join(root, "public", "assets", "demo-job", "source.mp4"),
    );
    expect(plan.renderProps.title).toBe("Demo Job");
    expect(plan.renderProps.videoSrc).toBe("assets/demo-job/source.mp4");
    expect(plan.renderProps.hook).toBe("The first three seconds matter");
    expect(plan.renderProps.cta).toBe("Follow for more");
  });

  it("uses a safe extension fallback when the source has no extension", () => {
    const brief = parseBrief({
      id: "extensionless",
      title: "Extensionless",
      source: "/tmp/input",
    });

    const plan = createJobPlan("/studio", brief);

    expect(plan.assetPath.endsWith("source.mp4")).toBe(true);
    expect(plan.renderProps.videoSrc).toBe("assets/extensionless/source.mp4");
  });
});
