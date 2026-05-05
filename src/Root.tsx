import "./index.css";
import { CalculateMetadataFunction, Composition, Still } from "remotion";
import type { StudioRenderProps } from "./core/types";
import { CoverStill } from "./remotion/CoverStill";
import { defaultRenderProps } from "./remotion/default-props";
import { DocumentaryWide } from "./remotion/DocumentaryWide";
import { VideoComposition } from "./remotion/VideoComposition";

const fps = 30;

const calculateVerticalMetadata: CalculateMetadataFunction<StudioRenderProps> = async ({
  props,
}) => {
  return {
    durationInFrames: Math.max(1, Math.ceil(props.durationSeconds * fps)),
    fps,
    width: 1080,
    height: 1920,
  };
};

const calculateWideMetadata: CalculateMetadataFunction<StudioRenderProps> = async ({
  props,
}) => {
  return {
    durationInFrames: Math.max(1, Math.ceil(props.durationSeconds * fps)),
    fps,
    width: 1920,
    height: 1080,
  };
};

export const RemotionRoot: React.FC = () => {
  return (
    <>
      <Composition
        id="CodexVertical"
        component={VideoComposition}
        durationInFrames={Math.ceil(defaultRenderProps.durationSeconds * fps)}
        fps={fps}
        width={1080}
        height={1920}
        defaultProps={defaultRenderProps}
        calculateMetadata={calculateVerticalMetadata}
      />
      <Still
        id="CodexCover"
        component={CoverStill}
        width={1080}
        height={1920}
        defaultProps={defaultRenderProps}
      />
      <Composition
        id="CodexDocumentaryWide"
        component={DocumentaryWide}
        durationInFrames={Math.ceil(defaultRenderProps.durationSeconds * fps)}
        fps={fps}
        width={1920}
        height={1080}
        defaultProps={defaultRenderProps}
        calculateMetadata={calculateWideMetadata}
      />
    </>
  );
};
