import path from "node:path";

export type XPackagePlan = {
  dir: string;
  postMarkdownPath: string;
  exportPath: string;
  qaPath: string;
};

export type YouTubePackagePlan = {
  dir: string;
  shortExportPath: string;
  longExportPath: string;
  thumbnail4kPath: string;
  thumbnailHdPath: string;
  titleOptionsPath: string;
  descriptionPath: string;
  chaptersPath: string;
  captionsSrtPath: string;
  qaPath: string;
};

export type PlatformPackagePlan = {
  x: XPackagePlan;
  youtube: YouTubePackagePlan;
  licenseManifestPath: string;
};

export const createPlatformPackagePlan = (
  jobDir: string,
  jobId: string,
): PlatformPackagePlan => {
  const xDir = path.join(jobDir, "platforms", "x");
  const youtubeDir = path.join(jobDir, "platforms", "youtube");

  return {
    x: {
      dir: xDir,
      postMarkdownPath: path.join(xDir, "post.md"),
      exportPath: path.join(xDir, `${jobId}-x.mp4`),
      qaPath: path.join(xDir, "qa.json"),
    },
    youtube: {
      dir: youtubeDir,
      shortExportPath: path.join(youtubeDir, `${jobId}-short.mp4`),
      longExportPath: path.join(youtubeDir, `${jobId}-long.mp4`),
      thumbnail4kPath: path.join(youtubeDir, "thumbnail-3840x2160.png"),
      thumbnailHdPath: path.join(youtubeDir, "thumbnail-1280x720.jpg"),
      titleOptionsPath: path.join(youtubeDir, "title-options.json"),
      descriptionPath: path.join(youtubeDir, "description.md"),
      chaptersPath: path.join(youtubeDir, "chapters.txt"),
      captionsSrtPath: path.join(youtubeDir, "captions.srt"),
      qaPath: path.join(youtubeDir, "qa.json"),
    },
    licenseManifestPath: path.join(jobDir, "license-manifest.json"),
  };
};
