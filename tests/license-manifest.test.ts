import { describe, expect, it } from "vitest";
import {
  createEmptyLicenseManifest,
  validateLicenseManifest,
} from "../src/core/license-manifest";

describe("license manifest", () => {
  it("requires source, creator, license and attribution for external assets", () => {
    const manifest = createEmptyLicenseManifest("demo-job");
    manifest.assets.push({
      id: "music-1",
      kind: "music",
      title: "Pulse",
      sourceName: "Freesound",
      sourceUrl: "https://example.com/pulse",
      creator: "",
      license: "",
      attributionText: "",
      downloadedAt: "2026-05-05",
      localPath: "jobs/demo/assets/music/pulse.mp3",
      commercialUse: "unknown",
    });

    const report = validateLicenseManifest(manifest);

    expect(report.passed).toBe(false);
    expect(report.issues.map((issue) => issue.code)).toEqual([
      "ASSET_CREATOR_MISSING",
      "ASSET_LICENSE_MISSING",
      "ASSET_ATTRIBUTION_MISSING",
      "COMMERCIAL_RIGHTS_UNKNOWN",
    ]);
  });

  it("passes when all asset rights metadata is present", () => {
    const manifest = createEmptyLicenseManifest("demo-job");
    manifest.assets.push({
      id: "sfx-1",
      kind: "sfx",
      title: "Soft whoosh",
      sourceName: "Freesound",
      sourceUrl: "https://example.com/whoosh",
      creator: "Sound Designer",
      license: "CC0",
      attributionText: "CC0 sound by Sound Designer",
      downloadedAt: "2026-05-05",
      localPath: "jobs/demo/assets/sfx/whoosh.wav",
      commercialUse: "allowed",
    });

    expect(validateLicenseManifest(manifest).passed).toBe(true);
  });
});
