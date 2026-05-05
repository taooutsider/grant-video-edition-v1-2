import fs from "node:fs";
import path from "node:path";

export type ToolManifestEntry = {
  command: string;
  args: string[];
  available: boolean;
  purpose: string;
};

export type ToolchainManifest = {
  studioRoot: string;
  pythonVenv: string;
  environment: {
    CUTAGENT_FFMPEG_DIR: string;
  };
  tools: {
    ffmpeg: ToolManifestEntry;
    ffprobe: ToolManifestEntry;
    remotion: ToolManifestEntry;
    cutagent: ToolManifestEntry;
    scenedetect: ToolManifestEntry;
    whisperx: ToolManifestEntry;
    essentia: ToolManifestEntry;
  };
};

type ExistsResolver = (candidate: string) => boolean;

const defaultExists: ExistsResolver = (candidate) => {
  if (candidate.includes(path.sep)) {
    return fs.existsSync(candidate);
  }

  return true;
};

const entry = (
  command: string,
  args: string[],
  purpose: string,
  exists: ExistsResolver,
): ToolManifestEntry => ({
  command,
  args,
  available: exists(command),
  purpose,
});

const staticFfmpegPlatformKey = (): string => {
  if (process.platform === "darwin" && process.arch === "arm64") {
    return "darwin_arm64";
  }

  if (process.platform === "darwin") {
    return "darwin";
  }

  if (process.platform === "linux" && process.arch === "arm64") {
    return "linux_arm64";
  }

  if (process.platform === "linux") {
    return "linux";
  }

  return process.platform;
};

export const createToolchainManifest = (
  studioRoot: string,
  exists: ExistsResolver = defaultExists,
): ToolchainManifest => {
  const pythonVenv = path.join(studioRoot, ".venv-video");
  const venvBin = path.join(pythonVenv, "bin");
  const python = path.join(venvBin, "python");
  const staticFfmpegDir = path.join(
    pythonVenv,
    "lib",
    "python3.11",
    "site-packages",
    "static_ffmpeg",
    "bin",
    staticFfmpegPlatformKey(),
  );
  const staticFfmpeg = path.join(staticFfmpegDir, "ffmpeg");
  const staticFfprobe = path.join(staticFfmpegDir, "ffprobe");
  const ffmpeg = exists(staticFfmpeg) ? staticFfmpeg : "ffmpeg";
  const ffprobe = exists(staticFfprobe) ? staticFfprobe : "ffprobe";

  return {
    studioRoot,
    pythonVenv,
    environment: {
      CUTAGENT_FFMPEG_DIR: staticFfmpegDir,
    },
    tools: {
      ffmpeg: entry(ffmpeg, [], "final encode, trims, muxing and audio filters", exists),
      ffprobe: entry(ffprobe, [], "media metadata and export validation", exists),
      remotion: entry("npx", ["remotion"], "React-based video renders and stills", exists),
      cutagent: entry(
        path.join(venvBin, "cutagent"),
        [],
        "agent-first FFmpeg EDL, cuts, probes and structured recovery",
        exists,
      ),
      scenedetect: entry(
        path.join(venvBin, "scenedetect"),
        [],
        "shot boundary detection and scene lists",
        exists,
      ),
      whisperx: entry(
        python,
        ["-m", "whisperx"],
        "word-level transcription and diarization-ready captions",
        exists,
      ),
      essentia: entry(
        python,
        ["-c", "import essentia"],
        "BPM, onset, mood, loudness and music/audio analysis",
        exists,
      ),
    },
  };
};
