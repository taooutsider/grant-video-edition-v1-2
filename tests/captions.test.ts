import { describe, expect, it } from "vitest";
import { parseSrtCaptions, pickActiveCaption } from "../src/core/captions";

describe("caption utilities", () => {
  it("parses SRT into Remotion-friendly captions", () => {
    const captions = parseSrtCaptions(`1
00:00:01,000 --> 00:00:02,400
First line

2
00:00:02,500 --> 00:00:04,000
Second line
continues
`);

    expect(captions).toEqual([
      {
        text: "First line",
        startMs: 1000,
        endMs: 2400,
        timestampMs: 1000,
        confidence: null,
      },
      {
        text: "Second line continues",
        startMs: 2500,
        endMs: 4000,
        timestampMs: 2500,
        confidence: null,
      },
    ]);
  });

  it("selects the caption active at a frame", () => {
    const captions = parseSrtCaptions(`1
00:00:00,000 --> 00:00:01,000
One

2
00:00:01,000 --> 00:00:02,000
Two
`);

    expect(pickActiveCaption(captions, 15, 30)?.text).toBe("One");
    expect(pickActiveCaption(captions, 45, 30)?.text).toBe("Two");
    expect(pickActiveCaption(captions, 75, 30)).toBeNull();
  });

  it.each([
    "00:00:02,000 --> 00:00:01,000",
    "00:00:01,000 --> 00:00:01,000",
  ])("rejects a non-positive caption range: %s", (range) => {
    expect(() =>
      parseSrtCaptions(`1
${range}
Invalid range
`),
    ).toThrow("Invalid SRT range: end must be after start");
  });
});
