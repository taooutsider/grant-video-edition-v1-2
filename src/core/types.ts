export type StudioFormat = "vertical" | "square" | "wide";

export type CaptionStyle = "emphasis" | "clean" | "karaoke";

export type StudioBrand = "tao-outsider" | "personal" | "neutral";

export type CreatorBrief = {
  id: string;
  title: string;
  source: string;
  formats: StudioFormat[];
  language: "pt" | "en" | "auto";
  captionStyle: CaptionStyle;
  brand: StudioBrand;
  hook: string;
  cta: string;
  notes: string;
  startAtSeconds: number;
  endAtSeconds: number | null;
};

export type StudioCaption = {
  text: string;
  startMs: number;
  endMs: number;
  timestampMs: number | null;
  confidence: number | null;
};

export type StudioRenderProps = {
  jobId: string;
  title: string;
  hook: string;
  cta: string;
  brand: StudioBrand;
  captionStyle: CaptionStyle;
  videoSrc: string;
  captions: StudioCaption[];
  durationSeconds: number;
  startAtSeconds: number;
  endAtSeconds: number | null;
  question?: string;
  speakerSegments?: SpeakerSegment[];
  logos?: StudioLogos;
};

export type SpeakerSegment = {
  name: string;
  role: string;
  startMs: number;
  endMs: number;
  accent: string;
};

export type StudioLogos = {
  outsiderWordmark: string;
  gittensorMark: string;
};

export type JobPlan = {
  jobId: string;
  jobDir: string;
  assetPath: string;
  publicAssetPath: string;
  metadataPath: string;
  briefPath: string;
  renderPropsPath: string;
  transcriptSrtPath: string;
  transcriptJsonPath: string;
  previewDir: string;
  renderPath: string;
  coverPath: string;
  renderProps: StudioRenderProps;
};
