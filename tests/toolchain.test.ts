import path from "node:path";
import { describe, expect, it } from "vitest";
import { createToolchainManifest } from "../src/core/toolchain";

describe("toolchain manifest", () => {
  it("uses the project video venv for Python editing tools", () => {
    const manifest = createToolchainManifest("/studio", () => true);

    expect(manifest.tools.cutagent.command).toBe(
      path.join("/studio", ".venv-video", "bin", "cutagent"),
    );
    expect(manifest.tools.scenedetect.command).toBe(
      path.join("/studio", ".venv-video", "bin", "scenedetect"),
    );
    expect(manifest.tools.whisperx.command).toBe(
      path.join("/studio", ".venv-video", "bin", "python"),
    );
    expect(manifest.tools.whisperx.args).toEqual(["-m", "whisperx"]);
  });

  it("marks unavailable tools without hiding the configured command", () => {
    const manifest = createToolchainManifest("/studio", (candidate) =>
      candidate.endsWith("ffmpeg"),
    );

    expect(manifest.tools.ffmpeg.available).toBe(true);
    expect(manifest.tools.ffprobe.available).toBe(false);
    expect(manifest.tools.cutagent.available).toBe(false);
  });
});
