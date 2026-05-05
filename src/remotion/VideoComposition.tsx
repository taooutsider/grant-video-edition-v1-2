import { Video } from "@remotion/media";
import {
  AbsoluteFill,
  interpolate,
  spring,
  staticFile,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";
import { pickActiveCaption } from "../core/captions";
import type { StudioRenderProps } from "../core/types";
import { brandLabel, theme } from "./theme";

const safeText = (value: string, fallback: string): string => {
  return value.trim() || fallback;
};

const CaptionBlock: React.FC<{
  props: StudioRenderProps;
}> = ({ props }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const caption = pickActiveCaption(props.captions, frame, fps);
  const entrance = spring({ frame, fps, config: { damping: 16, stiffness: 160 } });

  if (!caption) {
    return null;
  }

  const words = caption.text.split(" ");
  const emphasis = props.captionStyle === "emphasis";
  const lead = emphasis ? words.slice(0, -2).join(" ") : caption.text;
  const tail = emphasis ? words.slice(-2).join(" ") : "";

  return (
    <div
      style={{
        position: "absolute",
        left: 72,
        right: 72,
        bottom: 210,
        transform: `translateY(${interpolate(entrance, [0, 1], [24, 0])}px)`,
        opacity: entrance,
        display: "flex",
        justifyContent: "center",
      }}
    >
      <div
        style={{
          maxWidth: 920,
          padding: "28px 34px",
          background: theme.surfaceSoft,
          border: `1px solid ${theme.border}`,
          boxShadow: theme.shadow,
          backdropFilter: "blur(18px)",
        }}
      >
        <div
          style={{
            color: theme.text,
            fontFamily: "Inter, Geist, Arial, sans-serif",
            fontSize: props.captionStyle === "clean" ? 48 : 56,
            fontWeight: 850,
            lineHeight: 1.05,
            textAlign: "center",
            textTransform: props.captionStyle === "emphasis" ? "uppercase" : "none",
            letterSpacing: 0,
          }}
        >
          {lead}
          {tail ? <span style={{ color: theme.cyan }}> {tail}</span> : null}
        </div>
      </div>
    </div>
  );
};

const VideoLayer: React.FC<{ src: string; startAtSeconds: number }> = ({
  src,
  startAtSeconds,
}) => {
  const { fps } = useVideoConfig();

  if (!src.trim()) {
    return (
      <AbsoluteFill
        style={{
          background:
            "linear-gradient(145deg, #05070a 0%, #0a1720 38%, #10151c 100%)",
        }}
      />
    );
  }

  return (
    <>
      <AbsoluteFill>
        <Video
          src={staticFile(src)}
          trimBefore={Math.round(startAtSeconds * fps)}
          objectFit="cover"
          style={{
            width: "100%",
            height: "100%",
            filter: "blur(26px) brightness(0.45) saturate(1.2)",
            transform: "scale(1.12)",
          }}
        />
      </AbsoluteFill>
      <AbsoluteFill
        style={{
          width: "100%",
          height: "100%",
          padding: "86px 54px 150px",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
        }}
      >
        <Video
          src={staticFile(src)}
          trimBefore={Math.round(startAtSeconds * fps)}
          objectFit="cover"
          style={{
            width: "100%",
            height: "100%",
            border: `1px solid ${theme.border}`,
            boxShadow: theme.shadow,
          }}
        />
      </AbsoluteFill>
    </>
  );
};

export const VideoComposition: React.FC<StudioRenderProps> = (props) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const brand = brandLabel(props.brand);
  const introOpacity = interpolate(frame, [0, fps * 0.25, fps * 2.2], [0, 1, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  return (
    <AbsoluteFill style={{ background: theme.canvas, color: theme.text }}>
      <VideoLayer src={props.videoSrc} startAtSeconds={props.startAtSeconds} />
      <AbsoluteFill
        style={{
          background:
            "linear-gradient(180deg, rgba(5,7,10,0.72) 0%, rgba(5,7,10,0.08) 32%, rgba(5,7,10,0.16) 58%, rgba(5,7,10,0.88) 100%)",
        }}
      />

      <div
        style={{
          position: "absolute",
          top: 58,
          left: 58,
          right: 58,
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          fontFamily: "Inter, Geist, Arial, sans-serif",
        }}
      >
        <div
          style={{
            fontSize: 28,
            fontWeight: 850,
            letterSpacing: 0,
          }}
        >
          {brand}
        </div>
        <div
          style={{
            width: 18,
            height: 18,
            borderRadius: 99,
            background: theme.cyan,
            boxShadow: `0 0 28px ${theme.cyan}`,
          }}
        />
      </div>

      <div
        style={{
          position: "absolute",
          left: 72,
          right: 72,
          top: 190,
          opacity: introOpacity,
        }}
      >
        <div
          style={{
            color: theme.amber,
            fontSize: 32,
            fontWeight: 800,
            marginBottom: 18,
          }}
        >
          {safeText(props.hook, "Creator cut")}
        </div>
        <div
          style={{
            color: theme.text,
            fontSize: 78,
            fontWeight: 900,
            lineHeight: 0.95,
            maxWidth: 900,
            letterSpacing: 0,
          }}
        >
          {props.title}
        </div>
      </div>

      <CaptionBlock props={props} />

      <div
        style={{
          position: "absolute",
          left: 72,
          right: 72,
          bottom: 70,
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          color: theme.muted,
          fontSize: 26,
          fontWeight: 700,
        }}
      >
        <span>{safeText(props.cta, "Edited inside Codex")}</span>
        <span>{props.jobId}</span>
      </div>
    </AbsoluteFill>
  );
};
