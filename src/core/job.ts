import fs from "node:fs";
import path from "node:path";
import type { CreatorBrief, JobPlan, StudioRenderProps } from "./types";

const sourceExtension = (source: string): string => {
  const ext = path.extname(source).toLowerCase();
  return ext || ".mp4";
};

export const createJobPlan = (studioRoot: string, brief: CreatorBrief): JobPlan => {
  const jobDir = path.join(studioRoot, "jobs", brief.id);
  const ext = sourceExtension(brief.source);
  const assetPath = path.join(jobDir, "assets", `source${ext}`);
  const publicAssetPath = path.join(
    studioRoot,
    "public",
    "assets",
    brief.id,
    `source${ext}`,
  );

  const renderProps: StudioRenderProps = {
    jobId: brief.id,
    title: brief.title,
    hook: brief.hook,
    cta: brief.cta,
    brand: brief.brand,
    captionStyle: brief.captionStyle,
    videoSrc: `assets/${brief.id}/source${ext}`,
    captions: [],
    durationSeconds:
      brief.endAtSeconds === null ? 60 : brief.endAtSeconds - brief.startAtSeconds,
    startAtSeconds: brief.startAtSeconds,
    endAtSeconds: brief.endAtSeconds,
  };

  return {
    jobId: brief.id,
    jobDir,
    assetPath,
    publicAssetPath,
    metadataPath: path.join(jobDir, "metadata.json"),
    briefPath: path.join(jobDir, "brief.json"),
    renderPropsPath: path.join(jobDir, "render-props.json"),
    transcriptSrtPath: path.join(jobDir, "transcripts", "captions.srt"),
    transcriptJsonPath: path.join(jobDir, "transcripts", "captions.json"),
    previewDir: path.join(jobDir, "previews"),
    renderPath: path.join(jobDir, "renders", `${brief.id}.mp4`),
    coverPath: path.join(jobDir, "renders", `${brief.id}-cover.png`),
    renderProps,
  };
};

export const ensureJobDirectories = (plan: JobPlan): void => {
  [
    path.dirname(plan.assetPath),
    path.dirname(plan.publicAssetPath),
    path.dirname(plan.transcriptSrtPath),
    plan.previewDir,
    path.dirname(plan.renderPath),
  ].forEach((dir) => fs.mkdirSync(dir, { recursive: true }));
};

export const writeJobFiles = (plan: JobPlan, brief: CreatorBrief): void => {
  ensureJobDirectories(plan);
  fs.writeFileSync(plan.briefPath, `${JSON.stringify(brief, null, 2)}\n`);
  fs.writeFileSync(
    plan.renderPropsPath,
    `${JSON.stringify(plan.renderProps, null, 2)}\n`,
  );
};
