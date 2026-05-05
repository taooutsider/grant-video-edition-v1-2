import { describe, expect, it } from "vitest";
import { findActiveSpeaker } from "../src/core/speakers";

describe("speaker lookup", () => {
  it("finds the speaker active at a timestamp", () => {
    const speaker = findActiveSpeaker(
      [
        {
          name: "Grant El-Deir",
          role: "Co-Founder, Gittensor SN74",
          startMs: 6000,
          endMs: 30600,
          accent: "#ff6a00",
        },
      ],
      7000,
    );

    expect(speaker?.name).toBe("Grant El-Deir");
  });

  it("returns null outside all speaker ranges", () => {
    expect(findActiveSpeaker([], 1000)).toBeNull();
  });
});
