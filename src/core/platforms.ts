export type PlatformProfileId =
  | "x_portrait_safe"
  | "x_portrait_premium"
  | "x_wide_premium"
  | "x_square"
  | "youtube_short_1080"
  | "youtube_long_1080"
  | "youtube_long_4k_master"
  | "youtube_thumbnail_4k";

export type CaptionDelivery = "burned" | "burned_plus_srt" | "srt_sidecar" | "none";

export type PlatformProfile = {
  id: PlatformProfileId;
  label: string;
  platform: "x" | "youtube";
  width: number;
  height: number;
  fps: number | "source";
  maxFps: number | null;
  maxDurationSeconds: number | null;
  maxFileSizeMb: number | null;
  targetVideoBitrate: string | null;
  minVideoBitrate: number | null;
  audioBitrate: string | null;
  videoCodecs: string[];
  audioCodecs: string[];
  pixelFormats: string[];
  scanTypes: string[];
  captions: CaptionDelivery;
  chapters: boolean;
  thumbnailVariants: string[];
};

const platformProfiles: PlatformProfile[] = [
  {
    id: "x_portrait_safe",
    label: "X portrait safe",
    platform: "x",
    width: 720,
    height: 1280,
    fps: 30,
    maxFps: 60,
    maxDurationSeconds: 140,
    maxFileSizeMb: 512,
    targetVideoBitrate: "5-8 Mbps",
    minVideoBitrate: 5_000_000,
    audioBitrate: "128 kbps",
    videoCodecs: ["h264"],
    audioCodecs: ["aac"],
    pixelFormats: ["yuv420p"],
    scanTypes: ["progressive"],
    captions: "burned",
    chapters: false,
    thumbnailVariants: [],
  },
  {
    id: "x_portrait_premium",
    label: "X portrait premium",
    platform: "x",
    width: 1080,
    height: 1920,
    fps: 30,
    maxFps: 60,
    maxDurationSeconds: 14_400,
    maxFileSizeMb: 16_384,
    targetVideoBitrate: "8-16 Mbps",
    minVideoBitrate: 5_000_000,
    audioBitrate: "128 kbps",
    videoCodecs: ["h264"],
    audioCodecs: ["aac"],
    pixelFormats: ["yuv420p"],
    scanTypes: ["progressive"],
    captions: "burned",
    chapters: false,
    thumbnailVariants: [],
  },
  {
    id: "x_wide_premium",
    label: "X wide premium",
    platform: "x",
    width: 1920,
    height: 1080,
    fps: 30,
    maxFps: 60,
    maxDurationSeconds: 14_400,
    maxFileSizeMb: 16_384,
    targetVideoBitrate: "3-8 Mbps",
    minVideoBitrate: null,
    audioBitrate: "128-384 kbps",
    videoCodecs: ["h264"],
    audioCodecs: ["aac"],
    pixelFormats: ["yuv420p"],
    scanTypes: ["progressive"],
    captions: "burned",
    chapters: false,
    thumbnailVariants: ["1280x720"],
  },
  {
    id: "x_square",
    label: "X square",
    platform: "x",
    width: 720,
    height: 720,
    fps: 30,
    maxFps: 60,
    maxDurationSeconds: 140,
    maxFileSizeMb: 512,
    targetVideoBitrate: "5-8 Mbps",
    minVideoBitrate: 5_000_000,
    audioBitrate: "128 kbps",
    videoCodecs: ["h264"],
    audioCodecs: ["aac"],
    pixelFormats: ["yuv420p"],
    scanTypes: ["progressive"],
    captions: "burned",
    chapters: false,
    thumbnailVariants: [],
  },
  {
    id: "youtube_short_1080",
    label: "YouTube Short 1080",
    platform: "youtube",
    width: 1080,
    height: 1920,
    fps: 30,
    maxFps: 60,
    maxDurationSeconds: 180,
    maxFileSizeMb: null,
    targetVideoBitrate: "12-20 Mbps",
    minVideoBitrate: null,
    audioBitrate: "384 kbps stereo",
    videoCodecs: ["h264"],
    audioCodecs: ["aac", "opus"],
    pixelFormats: ["yuv420p"],
    scanTypes: ["progressive"],
    captions: "burned_plus_srt",
    chapters: false,
    thumbnailVariants: [],
  },
  {
    id: "youtube_long_1080",
    label: "YouTube long 1080",
    platform: "youtube",
    width: 1920,
    height: 1080,
    fps: "source",
    maxFps: 60,
    maxDurationSeconds: null,
    maxFileSizeMb: null,
    targetVideoBitrate: "12-20 Mbps",
    minVideoBitrate: null,
    audioBitrate: "384 kbps stereo",
    videoCodecs: ["h264"],
    audioCodecs: ["aac", "opus"],
    pixelFormats: ["yuv420p"],
    scanTypes: ["progressive"],
    captions: "srt_sidecar",
    chapters: true,
    thumbnailVariants: ["3840x2160", "1280x720"],
  },
  {
    id: "youtube_long_4k_master",
    label: "YouTube long 4K master",
    platform: "youtube",
    width: 3840,
    height: 2160,
    fps: "source",
    maxFps: 60,
    maxDurationSeconds: null,
    maxFileSizeMb: null,
    targetVideoBitrate: "35-68 Mbps",
    minVideoBitrate: null,
    audioBitrate: "384 kbps stereo",
    videoCodecs: ["h264", "hevc", "prores"],
    audioCodecs: ["aac", "opus"],
    pixelFormats: ["yuv420p", "yuv422p10le"],
    scanTypes: ["progressive"],
    captions: "srt_sidecar",
    chapters: true,
    thumbnailVariants: ["3840x2160", "1280x720"],
  },
  {
    id: "youtube_thumbnail_4k",
    label: "YouTube thumbnail 4K",
    platform: "youtube",
    width: 3840,
    height: 2160,
    fps: "source",
    maxFps: null,
    maxDurationSeconds: null,
    maxFileSizeMb: 50,
    targetVideoBitrate: null,
    minVideoBitrate: null,
    audioBitrate: null,
    videoCodecs: [],
    audioCodecs: [],
    pixelFormats: [],
    scanTypes: [],
    captions: "none",
    chapters: false,
    thumbnailVariants: ["3840x2160", "1280x720"],
  },
];

export const listPlatformProfiles = (): PlatformProfile[] => [...platformProfiles];

export const getPlatformProfile = (id: PlatformProfileId): PlatformProfile => {
  const profile = platformProfiles.find((candidate) => candidate.id === id);
  if (!profile) {
    throw new Error(`Unknown platform profile: ${id}`);
  }

  return profile;
};
