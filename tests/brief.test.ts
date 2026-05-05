import { describe, expect, it } from "vitest";
import { parseBrief, toSlug } from "../src/core/brief";

describe("brief contract", () => {
  it("normalizes a minimal creator video brief with useful defaults", () => {
    const brief = parseBrief({
      title: "SN74: Outsider Insights",
      source: "/tmp/source.mp4",
    });

    expect(brief.id).toMatch(/^sn74-outsider-insights-[a-z0-9]{6}$/);
    expect(brief.formats).toEqual(["vertical"]);
    expect(brief.language).toBe("pt");
    expect(brief.captionStyle).toBe("emphasis");
    expect(brief.brand).toBe("tao-outsider");
  });

  it("keeps explicit render intent and caption style", () => {
    const brief = parseBrief({
      id: "alpha-cut",
      title: "Alpha Cut",
      source: "/tmp/video.mov",
      formats: ["vertical", "square", "wide"],
      language: "en",
      captionStyle: "clean",
      hook: "Watch the liquidity shift.",
      cta: "Follow TAO Outsider",
    });

    expect(brief.id).toBe("alpha-cut");
    expect(brief.formats).toEqual(["vertical", "square", "wide"]);
    expect(brief.language).toBe("en");
    expect(brief.captionStyle).toBe("clean");
    expect(brief.cta).toBe("Follow TAO Outsider");
  });

  it("rejects briefs without a source video", () => {
    expect(() => parseBrief({ title: "No file" })).toThrow(/source/i);
  });

  it("creates stable filesystem slugs", () => {
    expect(toSlug("TAO Outsider × Gordon Frayne — Q3!")).toBe(
      "tao-outsider-gordon-frayne-q3",
    );
  });
});
