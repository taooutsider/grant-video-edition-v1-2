export type EditorTask =
  | "review_bad_edit"
  | "package_for_publish"
  | "cut_short"
  | "create_thumbnail"
  | "caption_pass";

export type TargetPlatform = "x" | "youtube" | "multi";

export type ResourceRecommendationInput = {
  task: EditorTask;
  targetPlatform: TargetPlatform;
  hasSourceVideo: boolean;
  hasExistingEdit: boolean;
  needsCaptions: boolean;
  needsThumbnail: boolean;
  longForm: boolean;
};

export type ResourceRecommendation = {
  primaryResources: string[];
  notes: string[];
};

const unique = (items: string[]): string[] => [...new Set(items)];

export const recommendResourcesForTask = (
  input: ResourceRecommendationInput,
): ResourceRecommendation => {
  const resources: string[] = [];
  const notes: string[] = [];

  if (input.task === "review_bad_edit") {
    resources.push("ffprobe", "quality-gates", "frame-contact-sheet");
    if (input.needsCaptions) {
      resources.push("caption-review");
    }
    notes.push("Compare the existing edit against platform specs before changing style.");
  }

  if (input.task === "package_for_publish") {
    resources.push("ffprobe", "quality-gates", "license-manifest");
    if (input.targetPlatform === "youtube" || input.targetPlatform === "multi") {
      resources.push("youtube-platform-profile", "title-generator", "description-builder");
    }
    if (input.needsThumbnail) {
      resources.push("thumbnail-generator");
    }
    if (input.longForm) {
      resources.push("chapter-builder");
    }
  }

  if (input.task === "cut_short") {
    resources.push("whisperx", "pyscenedetect", "cutagent", "remotion");
    if (input.needsCaptions) {
      resources.push("animated-captions");
    }
    notes.push("Use transcript and scene boundaries before deciding final cuts.");
  }

  if (input.task === "create_thumbnail") {
    resources.push("remotion-still", "thumbnail-generator", "imagegen");
  }

  if (input.task === "caption_pass") {
    resources.push("whisperx", "caption-review", "remotion-captions");
  }

  if (input.targetPlatform === "x") {
    resources.push("x-platform-profile");
  } else if (input.targetPlatform === "youtube") {
    resources.push("youtube-platform-profile");
  } else {
    resources.push("x-platform-profile", "youtube-platform-profile");
  }

  if (input.hasExistingEdit) {
    notes.push("Preserve useful timing decisions from the existing edit when they work.");
  }

  if (!input.hasSourceVideo) {
    notes.push("Ask for source media before rebuilding cuts or captions.");
  }

  return {
    primaryResources: unique(resources),
    notes,
  };
};
