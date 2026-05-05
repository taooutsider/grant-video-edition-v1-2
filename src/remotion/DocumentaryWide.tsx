import { Video } from "@remotion/media";
import { Img } from "remotion";
import {
  AbsoluteFill,
  interpolate,
  spring,
  staticFile,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";
import { pickActiveCaption } from "../core/captions";
import { findActiveSpeaker } from "../core/speakers";
import type { SpeakerSegment, StudioRenderProps } from "../core/types";

const orange = "#ff6a00";
const cyan = "#49d7ff";
const ink = "#05070a";

const questionText =
  "When do you expect most open-source code to start being created by autonomous agents rather than by humans?";

const normalizeQuestion = (value: string | undefined): string => {
  return value?.trim() || questionText;
};

const episodeLabel = (props: StudioRenderProps): string => {
  const match = `${props.jobId} ${props.title}`.match(/\bq(\d+)\b/i);
  return match ? `Q${match[1]}` : "Q1";
};

const LogoStrip: React.FC<{ props: StudioRenderProps }> = ({ props }) => {
  const outsider = props.logos?.outsiderWordmark ?? "assets/brands/outsider-wordmark.jpg";
  const gittensor = props.logos?.gittensorMark ?? "assets/brands/gittensor-white.jpg";
  const episode = episodeLabel(props);

  return (
    <div
      style={{
        position: "absolute",
        top: 0,
        left: 0,
        right: 0,
        height: 116,
        background: "linear-gradient(180deg, rgba(5,7,10,1), rgba(5,7,10,0.96))",
        borderBottom: "1px solid rgba(255,255,255,0.12)",
        display: "flex",
        alignItems: "center",
        justifyContent: "space-between",
        padding: "0 54px",
        fontFamily: "Inter, Geist, Arial, sans-serif",
      }}
    >
      <div style={{ display: "flex", alignItems: "center", gap: 28 }}>
        <Img
          src={staticFile(outsider)}
          style={{
            width: 220,
            height: 58,
            objectFit: "contain",
            objectPosition: "left center",
          }}
        />
        <div
          style={{
            height: 44,
            width: 1,
            background: "rgba(255,255,255,0.18)",
          }}
        />
        <div>
          <div style={{ color: "rgba(255,255,255,0.62)", fontSize: 18, fontWeight: 700 }}>
            OUTSIDER INSIGHTS
          </div>
          <div style={{ color: "white", fontSize: 26, fontWeight: 850 }}>
            SN74 x Gittensor
          </div>
        </div>
      </div>

      <div style={{ display: "flex", alignItems: "center", gap: 18 }}>
        <div
          style={{
            color: "rgba(255,255,255,0.74)",
            fontSize: 23,
            fontWeight: 750,
          }}
        >
          {episode} · @TAOOUTSIDER
        </div>
        <Img
          src={staticFile(gittensor)}
          style={{
            width: 54,
            height: 54,
            objectFit: "cover",
            borderRadius: 8,
          }}
        />
      </div>
    </div>
  );
};

const IntroCard: React.FC<{ props: StudioRenderProps }> = ({ props }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const episode = episodeLabel(props);
  const opacity = interpolate(frame, [0, fps * 0.3, fps * 5.45, fps * 5.95], [1, 1, 1, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const y = interpolate(frame, [0, fps * 0.8], [18, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  if (opacity <= 0) {
    return null;
  }

  return (
    <AbsoluteFill
      style={{
        background:
          "radial-gradient(circle at 18% 18%, rgba(255,106,0,0.28), transparent 32%), radial-gradient(circle at 82% 78%, rgba(73,215,255,0.16), transparent 28%), #05070a",
        opacity,
        fontFamily: "Inter, Geist, Arial, sans-serif",
        transform: `translateY(${y}px)`,
      }}
    >
      <div
        style={{
          position: "absolute",
          left: 86,
          right: 86,
          top: 96,
          color: "rgba(255,255,255,0.62)",
          fontSize: 24,
          fontWeight: 800,
          letterSpacing: 0,
        }}
      >
        OUTSIDER INSIGHTS · GITTENSOR SN74 · {episode}
      </div>
      <div
        style={{
          position: "absolute",
          left: 86,
          right: 180,
          top: 230,
          color: "white",
          fontSize: 76,
          lineHeight: 1,
          fontWeight: 900,
          letterSpacing: 0,
        }}
      >
        {normalizeQuestion(props.question)}
      </div>
      <div
        style={{
          position: "absolute",
          left: 86,
          bottom: 90,
          display: "flex",
          gap: 14,
          color: "white",
          alignItems: "center",
          fontSize: 30,
          fontWeight: 800,
        }}
      >
        <span style={{ color: orange }}>●</span>
        Grant El-Deir · Landyn Moreno · Alexander Castañeda
      </div>
    </AbsoluteFill>
  );
};

const SpeakerLowerThird: React.FC<{ speaker: SpeakerSegment | null }> = ({ speaker }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const entrance = spring({ frame, fps, config: { damping: 24, stiffness: 180 } });

  if (!speaker) {
    return null;
  }

  return (
    <div
      style={{
        position: "absolute",
        left: 54,
        bottom: 184,
        minWidth: 455,
        transform: `translateX(${interpolate(entrance, [0, 1], [-36, 0])}px)`,
        opacity: entrance,
        fontFamily: "Inter, Geist, Arial, sans-serif",
      }}
    >
      <div
        style={{
          background: "rgba(5,7,10,0.88)",
          border: "1px solid rgba(255,255,255,0.13)",
          boxShadow: "0 22px 60px rgba(0,0,0,0.32)",
          padding: "18px 24px 20px",
          borderLeft: `6px solid ${speaker.accent}`,
        }}
      >
        <div
          style={{
            color: "rgba(255,255,255,0.58)",
            fontSize: 17,
            fontWeight: 800,
            textTransform: "uppercase",
          }}
        >
          {speaker.role}
        </div>
        <div
          style={{
            color: "white",
            fontSize: 34,
            fontWeight: 900,
            marginTop: 4,
          }}
        >
          {speaker.name}
        </div>
      </div>
    </div>
  );
};

const CaptionLayer: React.FC<{ props: StudioRenderProps }> = ({ props }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const caption = pickActiveCaption(props.captions, frame, fps);

  if (!caption) {
    return null;
  }

  return (
    <div
      style={{
        position: "absolute",
        left: 520,
        right: 72,
        bottom: 62,
        minHeight: 112,
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        fontFamily: "Inter, Geist, Arial, sans-serif",
      }}
    >
      <div
        style={{
          color: "white",
          fontSize: 45,
          fontWeight: 850,
          lineHeight: 1.13,
          textAlign: "left",
          textShadow: "0 3px 18px rgba(0,0,0,0.84)",
          letterSpacing: 0,
          width: "100%",
        }}
      >
        {caption.text}
      </div>
    </div>
  );
};

const EditorialOverlays: React.FC<{ props: StudioRenderProps }> = ({ props }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const timestampMs = (frame / fps) * 1000;
  const speaker = findActiveSpeaker(props.speakerSegments, timestampMs);
  const progress = Math.min(1, timestampMs / (props.durationSeconds * 1000));

  return (
    <>
      <AbsoluteFill
        style={{
          background:
            "linear-gradient(180deg, rgba(0,0,0,0.15) 0%, rgba(0,0,0,0) 35%, rgba(0,0,0,0) 67%, rgba(0,0,0,0.52) 100%)",
        }}
      />
      <LogoStrip props={props} />
      <div
        style={{
          position: "absolute",
          left: 0,
          bottom: 0,
          height: 330,
          right: 0,
          background:
            "linear-gradient(180deg, rgba(5,7,10,0.0) 0%, rgba(5,7,10,0.94) 20%, rgba(5,7,10,1) 58%, rgba(5,7,10,1) 100%)",
        }}
      />
      <div
        style={{
          position: "absolute",
          top: 115,
          left: 0,
          width: `${progress * 100}%`,
          height: 3,
          background: `linear-gradient(90deg, ${orange}, ${cyan})`,
        }}
      />
      <SpeakerLowerThird speaker={speaker} />
      <CaptionLayer props={props} />
    </>
  );
};

export const DocumentaryWide: React.FC<StudioRenderProps> = (props) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const videoOpacity = interpolate(frame, [fps * 5.3, fps * 6.0], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const videoScale = interpolate(frame, [0, props.durationSeconds * fps], [1.015, 1.035], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  return (
    <AbsoluteFill style={{ background: ink }}>
      <AbsoluteFill style={{ opacity: videoOpacity, transform: `scale(${videoScale})` }}>
        <Video
          src={staticFile(props.videoSrc)}
          trimBefore={Math.round(props.startAtSeconds * fps)}
          objectFit="cover"
          style={{
            width: "100%",
            height: "100%",
            filter: "contrast(1.04) saturate(1.04) brightness(0.86)",
          }}
        />
      </AbsoluteFill>
      <EditorialOverlays props={props} />
      <IntroCard props={props} />
    </AbsoluteFill>
  );
};
