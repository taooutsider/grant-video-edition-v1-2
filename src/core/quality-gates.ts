import type { MediaMetadata } from "./media";
import type { PlatformProfile } from "./platforms";

export type QualityIssueCode =
  | "DIMENSIONS_MISMATCH"
  | "DURATION_TOO_LONG"
  | "FILE_TOO_LARGE"
  | "FPS_TOO_HIGH"
  | "VIDEO_CODEC_UNSUPPORTED"
  | "AUDIO_CODEC_UNSUPPORTED"
  | "PIXEL_FORMAT_UNSUPPORTED"
  | "SCAN_TYPE_UNSUPPORTED"
  | "VIDEO_BITRATE_TOO_LOW";

export type QualityIssue = {
  code: QualityIssueCode;
  message: string;
};

export type QualityReport = {
  profileId: string;
  passed: boolean;
  issues: QualityIssue[];
};

const bytesFromMb = (value: number): number => value * 1024 * 1024;

const normalizeCodec = (value: string | null): string | null =>
  value?.toLowerCase().replace("libx264", "h264").replace("avc1", "h264") ?? null;

export const validateMediaAgainstProfile = (
  metadata: MediaMetadata,
  profile: PlatformProfile,
): QualityReport => {
  const issues: QualityIssue[] = [];

  if (metadata.width !== profile.width || metadata.height !== profile.height) {
    issues.push({
      code: "DIMENSIONS_MISMATCH",
      message: `Expected ${profile.width}x${profile.height}, got ${metadata.width ?? "unknown"}x${metadata.height ?? "unknown"}.`,
    });
  }

  if (
    profile.maxDurationSeconds !== null &&
    metadata.durationSeconds !== null &&
    metadata.durationSeconds > profile.maxDurationSeconds
  ) {
    issues.push({
      code: "DURATION_TOO_LONG",
      message: `Expected duration <= ${profile.maxDurationSeconds}s, got ${metadata.durationSeconds}s.`,
    });
  }

  if (
    profile.maxFileSizeMb !== null &&
    metadata.sizeBytes !== null &&
    metadata.sizeBytes > bytesFromMb(profile.maxFileSizeMb)
  ) {
    issues.push({
      code: "FILE_TOO_LARGE",
      message: `Expected file <= ${profile.maxFileSizeMb}MB.`,
    });
  }

  if (profile.maxFps !== null && metadata.fps !== null && metadata.fps > profile.maxFps) {
    issues.push({
      code: "FPS_TOO_HIGH",
      message: `Expected FPS <= ${profile.maxFps}, got ${metadata.fps}.`,
    });
  }

  const videoCodec = normalizeCodec(metadata.videoCodec);
  if (
    profile.videoCodecs.length > 0 &&
    (!videoCodec || !profile.videoCodecs.includes(videoCodec))
  ) {
    issues.push({
      code: "VIDEO_CODEC_UNSUPPORTED",
      message: `Expected video codec ${profile.videoCodecs.join(" or ")}.`,
    });
  }

  const audioCodec = normalizeCodec(metadata.audioCodec);
  if (
    profile.audioCodecs.length > 0 &&
    (!audioCodec || !profile.audioCodecs.includes(audioCodec))
  ) {
    issues.push({
      code: "AUDIO_CODEC_UNSUPPORTED",
      message: `Expected audio codec ${profile.audioCodecs.join(" or ")}.`,
    });
  }

  if (
    profile.pixelFormats.length > 0 &&
    metadata.pixelFormat !== null &&
    !profile.pixelFormats.includes(metadata.pixelFormat)
  ) {
    issues.push({
      code: "PIXEL_FORMAT_UNSUPPORTED",
      message: `Expected pixel format ${profile.pixelFormats.join(" or ")}.`,
    });
  }

  if (
    profile.scanTypes.length > 0 &&
    metadata.scanType !== null &&
    !profile.scanTypes.includes(metadata.scanType)
  ) {
    issues.push({
      code: "SCAN_TYPE_UNSUPPORTED",
      message: `Expected scan type ${profile.scanTypes.join(" or ")}.`,
    });
  }

  if (
    profile.minVideoBitrate !== null &&
    metadata.bitRate !== null &&
    metadata.bitRate < profile.minVideoBitrate
  ) {
    issues.push({
      code: "VIDEO_BITRATE_TOO_LOW",
      message: `Expected bitrate >= ${profile.minVideoBitrate}bps.`,
    });
  }

  return {
    profileId: profile.id,
    passed: issues.length === 0,
    issues,
  };
};
