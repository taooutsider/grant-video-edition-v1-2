import { execFileSync } from "node:child_process";
import fs from "node:fs";
import path from "node:path";
import { parseBrief } from "./core/brief";
import { parseSrtCaptions } from "./core/captions";
import { recommendResourcesForTask } from "./core/editor-router";
import { createJobPlan, ensureJobDirectories, writeJobFiles } from "./core/job";
import {
  createEmptyLicenseManifest,
  validateLicenseManifest,
} from "./core/license-manifest";
import { probeMedia } from "./core/media";
import { createPlatformPackagePlan } from "./core/platform-package";
import {
  getPlatformProfile,
  listPlatformProfiles,
  type PlatformProfileId,
} from "./core/platforms";
import { validateMediaAgainstProfile } from "./core/quality-gates";
import { createToolchainManifest } from "./core/toolchain";
import type { CreatorBrief, JobPlan, StudioRenderProps } from "./core/types";

const studioRoot = process.cwd();

const readJson = (filePath: string): unknown => {
  return JSON.parse(fs.readFileSync(filePath, "utf8"));
};

const writeJson = (filePath: string, value: unknown): void => {
  fs.mkdirSync(path.dirname(filePath), { recursive: true });
  fs.writeFileSync(filePath, `${JSON.stringify(value, null, 2)}\n`);
};

const writeText = (filePath: string, value: string): void => {
  fs.mkdirSync(path.dirname(filePath), { recursive: true });
  fs.writeFileSync(filePath, value);
};

const loadPlan = (jobId: string): { brief: CreatorBrief; plan: JobPlan } => {
  const briefPath = path.join(studioRoot, "jobs", jobId, "brief.json");
  const brief = parseBrief(readJson(briefPath));
  return { brief, plan: createJobPlan(studioRoot, brief) };
};

const copySource = (plan: JobPlan, source: string): void => {
  if (!fs.existsSync(source)) {
    throw new Error(`Source media does not exist: ${source}`);
  }

  ensureJobDirectories(plan);
  fs.copyFileSync(source, plan.assetPath);
  fs.copyFileSync(source, plan.publicAssetPath);
};

const readRenderProps = (plan: JobPlan): StudioRenderProps => {
  if (!fs.existsSync(plan.renderPropsPath)) {
    return plan.renderProps;
  }

  return readJson(plan.renderPropsPath) as StudioRenderProps;
};

const updateRenderProps = (
  plan: JobPlan,
  updater: (props: StudioRenderProps) => StudioRenderProps,
): StudioRenderProps => {
  const props = updater(readRenderProps(plan));
  writeJson(plan.renderPropsPath, props);
  return props;
};

const commandPlan = (briefFile: string, shouldCopySource: boolean): void => {
  const brief = parseBrief(readJson(path.resolve(briefFile)));
  const plan = createJobPlan(studioRoot, brief);

  writeJobFiles(plan, brief);

  if (shouldCopySource) {
    copySource(plan, brief.source);
  }

  console.log(`Job ready: ${brief.id}`);
  console.log(`Brief: ${path.relative(studioRoot, plan.briefPath)}`);
  console.log(`Props: ${path.relative(studioRoot, plan.renderPropsPath)}`);
};

const commandDoctor = (): void => {
  const manifest = createToolchainManifest(studioRoot);
  console.log(JSON.stringify(manifest, null, 2));
};

const toolEnv = (): NodeJS.ProcessEnv => {
  const manifest = createToolchainManifest(studioRoot);
  return {
    ...process.env,
    ...manifest.environment,
  };
};

const commandCutAgentDoctor = (): void => {
  const manifest = createToolchainManifest(studioRoot);
  execFileSync(manifest.tools.cutagent.command, ["doctor"], {
    stdio: "inherit",
    env: toolEnv(),
  });
};

const commandProfiles = (): void => {
  console.log(JSON.stringify(listPlatformProfiles(), null, 2));
};

const commandAnalyze = (jobId: string): void => {
  const { plan } = loadPlan(jobId);
  const metadata = probeMedia(plan.publicAssetPath);
  writeJson(plan.metadataPath, metadata);

  updateRenderProps(plan, (props) => ({
    ...props,
    durationSeconds:
      props.endAtSeconds === null
        ? Math.max(1, (metadata.durationSeconds ?? props.durationSeconds) - props.startAtSeconds)
        : props.endAtSeconds - props.startAtSeconds,
  }));

  console.log(`Metadata written: ${path.relative(studioRoot, plan.metadataPath)}`);
};

const commandValidate = (
  jobId: string,
  profileId: string,
  mediaPath?: string,
): void => {
  const { plan } = loadPlan(jobId);
  const profile = getPlatformProfile(profileId as PlatformProfileId);
  const targetPath = mediaPath ? path.resolve(mediaPath) : plan.renderPath;
  const metadata = probeMedia(targetPath);
  const report = validateMediaAgainstProfile(metadata, profile);
  const packagePlan = createPlatformPackagePlan(plan.jobDir, plan.jobId);
  const qaPath =
    profile.platform === "x"
      ? packagePlan.x.qaPath
      : path.join(packagePlan.youtube.dir, `${profile.id}-qa.json`);

  writeJson(qaPath, {
    file: targetPath,
    metadata,
    report,
  });

  console.log(JSON.stringify(report, null, 2));
  if (!report.passed) {
    process.exitCode = 2;
  }
};

const commandInitLicense = (jobId: string): void => {
  const { plan } = loadPlan(jobId);
  const packagePlan = createPlatformPackagePlan(plan.jobDir, plan.jobId);
  if (!fs.existsSync(packagePlan.licenseManifestPath)) {
    writeJson(packagePlan.licenseManifestPath, createEmptyLicenseManifest(jobId));
  }

  const manifest = readJson(packagePlan.licenseManifestPath);
  const report = validateLicenseManifest(manifest as ReturnType<typeof createEmptyLicenseManifest>);
  writeJson(path.join(plan.jobDir, "license-qa.json"), report);

  console.log(`License manifest: ${path.relative(studioRoot, packagePlan.licenseManifestPath)}`);
  console.log(JSON.stringify(report, null, 2));
};

const commandRoute = (
  task: string,
  targetPlatform: string,
  longForm = "false",
): void => {
  const recommendation = recommendResourcesForTask({
    task: task as Parameters<typeof recommendResourcesForTask>[0]["task"],
    targetPlatform: targetPlatform as Parameters<
      typeof recommendResourcesForTask
    >[0]["targetPlatform"],
    hasSourceVideo: true,
    hasExistingEdit: task === "review_bad_edit",
    needsCaptions: true,
    needsThumbnail: targetPlatform === "youtube",
    longForm: longForm === "true",
  });

  console.log(JSON.stringify(recommendation, null, 2));
};

const commandImportSrt = (jobId: string, srtPath: string): void => {
  const { plan } = loadPlan(jobId);
  const srt = fs.readFileSync(path.resolve(srtPath), "utf8");
  const captions = parseSrtCaptions(srt);

  fs.mkdirSync(path.dirname(plan.transcriptSrtPath), { recursive: true });
  fs.copyFileSync(path.resolve(srtPath), plan.transcriptSrtPath);
  writeJson(plan.transcriptJsonPath, captions);
  updateRenderProps(plan, (props) => ({ ...props, captions }));

  console.log(`Imported ${captions.length} captions into ${jobId}`);
};

const commandDetectScenes = (jobId: string): void => {
  const { plan } = loadPlan(jobId);
  const packagePlan = createPlatformPackagePlan(plan.jobDir, plan.jobId);
  const outDir = path.join(plan.jobDir, "analysis", "scenes");
  fs.mkdirSync(outDir, { recursive: true });

  const toolchain = createToolchainManifest(studioRoot);
  execFileSync(
    toolchain.tools.scenedetect.command,
    ["-i", plan.assetPath, "-o", outDir, "detect-adaptive", "list-scenes"],
    { stdio: "inherit" },
  );

  writeJson(path.join(plan.jobDir, "analysis", "scene-tool.json"), {
    tool: "pyscenedetect",
    outputDir: outDir,
    xPackageDir: packagePlan.x.dir,
    youtubePackageDir: packagePlan.youtube.dir,
  });
};

const commandTranscribe = (jobId: string, language = "pt"): void => {
  const { plan } = loadPlan(jobId);
  const outDir = path.dirname(plan.transcriptSrtPath);
  fs.mkdirSync(outDir, { recursive: true });

  const whisperBin = process.env.WHISPER_BIN ?? "whisper";
  execFileSync(
    whisperBin,
    [
      plan.assetPath,
      "--model",
      "small",
      "--language",
      language,
      "--output_format",
      "srt",
      "--output_dir",
      outDir,
    ],
    { stdio: "inherit" },
  );

  const generatedSrt = path.join(outDir, "source.srt");
  if (!fs.existsSync(generatedSrt)) {
    throw new Error(`Whisper completed, but no SRT was found at ${generatedSrt}`);
  }

  commandImportSrt(jobId, generatedSrt);
};

const commandTranscribeWhisperX = (jobId: string, language = "pt"): void => {
  const { plan } = loadPlan(jobId);
  const outDir = path.join(plan.jobDir, "transcripts", "whisperx");
  fs.mkdirSync(outDir, { recursive: true });

  const toolchain = createToolchainManifest(studioRoot);
  execFileSync(
    toolchain.tools.whisperx.command,
    [
      ...toolchain.tools.whisperx.args,
      plan.assetPath,
      "--language",
      language,
      "--output_dir",
      outDir,
      "--output_format",
      "all",
    ],
    { stdio: "inherit" },
  );
};

const commandRender = (jobId: string): void => {
  const { plan } = loadPlan(jobId);
  fs.mkdirSync(path.dirname(plan.renderPath), { recursive: true });

  execFileSync(
    "npx",
    [
      "remotion",
      "render",
      "src/index.ts",
      "CodexVertical",
      plan.renderPath,
      `--props=${plan.renderPropsPath}`,
    ],
    { stdio: "inherit" },
  );
};

const renderVerticalTo = (plan: JobPlan, outputPath: string, scale?: string): void => {
  fs.mkdirSync(path.dirname(outputPath), { recursive: true });

  const args = [
    "remotion",
    "render",
    "src/index.ts",
    "CodexVertical",
    outputPath,
    `--props=${plan.renderPropsPath}`,
  ];

  if (scale) {
    args.push(`--scale=${scale}`);
  }

  execFileSync("npx", args, { stdio: "inherit" });
};

const commandExportX = (jobId: string, mode = "safe"): void => {
  const { plan } = loadPlan(jobId);
  const packagePlan = createPlatformPackagePlan(plan.jobDir, plan.jobId);
  const profile =
    mode === "premium"
      ? getPlatformProfile("x_portrait_premium")
      : getPlatformProfile("x_portrait_safe");

  renderVerticalTo(
    plan,
    packagePlan.x.exportPath,
    profile.id === "x_portrait_safe" ? "0.6666666667" : undefined,
  );
  commandValidate(jobId, profile.id, packagePlan.x.exportPath);
};

const commandExportYouTubeShort = (jobId: string): void => {
  const { plan } = loadPlan(jobId);
  const packagePlan = createPlatformPackagePlan(plan.jobDir, plan.jobId);
  renderVerticalTo(plan, packagePlan.youtube.shortExportPath);
  commandValidate(jobId, "youtube_short_1080", packagePlan.youtube.shortExportPath);
};

const commandCover = (jobId: string): void => {
  const { plan } = loadPlan(jobId);
  fs.mkdirSync(path.dirname(plan.coverPath), { recursive: true });

  execFileSync(
    "npx",
    [
      "remotion",
      "still",
      "src/index.ts",
      "CodexCover",
      plan.coverPath,
      `--props=${plan.renderPropsPath}`,
    ],
    { stdio: "inherit" },
  );
};

const commandPackageX = (jobId: string): void => {
  const { brief, plan } = loadPlan(jobId);
  const packagePlan = createPlatformPackagePlan(plan.jobDir, plan.jobId);
  writeText(
    packagePlan.x.postMarkdownPath,
    `${brief.hook}\n\n${brief.cta}\n`,
  );
  writeJson(path.join(packagePlan.x.dir, "profile.json"), getPlatformProfile("x_portrait_safe"));
  console.log(`X package: ${path.relative(studioRoot, packagePlan.x.dir)}`);
};

const commandPackageYouTube = (jobId: string): void => {
  const { brief, plan } = loadPlan(jobId);
  const packagePlan = createPlatformPackagePlan(plan.jobDir, plan.jobId);
  writeJson(packagePlan.youtube.titleOptionsPath, [
    brief.title,
    brief.hook,
    `${brief.title}: ${brief.hook}`,
  ]);
  writeText(
    packagePlan.youtube.descriptionPath,
    `${brief.hook}\n\n${brief.notes || "Description draft pending final edit review."}\n\n${brief.cta}\n`,
  );
  writeText(packagePlan.youtube.chaptersPath, "00:00 Intro\n");
  if (fs.existsSync(plan.transcriptSrtPath)) {
    fs.copyFileSync(plan.transcriptSrtPath, packagePlan.youtube.captionsSrtPath);
  }
  writeJson(path.join(packagePlan.youtube.dir, "profiles.json"), [
    getPlatformProfile("youtube_short_1080"),
    getPlatformProfile("youtube_long_1080"),
    getPlatformProfile("youtube_long_4k_master"),
  ]);
  console.log(`YouTube package: ${path.relative(studioRoot, packagePlan.youtube.dir)}`);
};

const usage = (): never => {
  console.log(`Codex Video Studio

Usage:
  npm run codex-video -- doctor
  npm run codex-video -- cutagent-doctor
  npm run codex-video -- profiles
  npm run codex-video -- plan <brief.json>
  npm run codex-video -- init <brief.json>
  npm run codex-video -- analyze <job-id>
  npm run codex-video -- validate <job-id> <profile-id> [media.mp4]
  npm run codex-video -- route <task> <x|youtube|multi> [long-form:true|false]
  npm run codex-video -- init-license <job-id>
  npm run codex-video -- scenes <job-id>
  npm run codex-video -- import-srt <job-id> <captions.srt>
  npm run codex-video -- transcribe <job-id> [language]
  npm run codex-video -- transcribe-whisperx <job-id> [language]
  npm run codex-video -- render <job-id>
  npm run codex-video -- export-x <job-id> [safe|premium]
  npm run codex-video -- export-youtube-short <job-id>
  npm run codex-video -- cover <job-id>
  npm run codex-video -- package-x <job-id>
  npm run codex-video -- package-youtube <job-id>
`);
  process.exit(1);
};

const [command, first, second] = process.argv.slice(2);

try {
  if (command === "doctor") {
    commandDoctor();
  } else if (command === "cutagent-doctor") {
    commandCutAgentDoctor();
  } else if (command === "profiles") {
    commandProfiles();
  } else if (command === "plan" && first) {
    commandPlan(first, false);
  } else if (command === "init" && first) {
    commandPlan(first, true);
  } else if (command === "analyze" && first) {
    commandAnalyze(first);
  } else if (command === "validate" && first && second) {
    commandValidate(first, second, process.argv.slice(2)[3]);
  } else if (command === "route" && first && second) {
    commandRoute(first, second, process.argv.slice(2)[3]);
  } else if (command === "init-license" && first) {
    commandInitLicense(first);
  } else if (command === "scenes" && first) {
    commandDetectScenes(first);
  } else if (command === "import-srt" && first && second) {
    commandImportSrt(first, second);
  } else if (command === "transcribe" && first) {
    commandTranscribe(first, second ?? "pt");
  } else if (command === "transcribe-whisperx" && first) {
    commandTranscribeWhisperX(first, second ?? "pt");
  } else if (command === "render" && first) {
    commandRender(first);
  } else if (command === "export-x" && first) {
    commandExportX(first, second ?? "safe");
  } else if (command === "export-youtube-short" && first) {
    commandExportYouTubeShort(first);
  } else if (command === "cover" && first) {
    commandCover(first);
  } else if (command === "package-x" && first) {
    commandPackageX(first);
  } else if (command === "package-youtube" && first) {
    commandPackageYouTube(first);
  } else {
    usage();
  }
} catch (error) {
  console.error(error instanceof Error ? error.message : error);
  process.exit(1);
}
