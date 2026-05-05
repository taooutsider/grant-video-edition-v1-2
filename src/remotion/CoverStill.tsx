import { Video } from "@remotion/media";
import { AbsoluteFill, staticFile } from "remotion";
import type { StudioRenderProps } from "../core/types";
import { brandLabel, theme } from "./theme";

export const CoverStill: React.FC<StudioRenderProps> = (props) => {
  const hasVideo = props.videoSrc.trim().length > 0;

  return (
    <AbsoluteFill style={{ background: theme.canvas, color: theme.text }}>
      {hasVideo ? (
        <Video
          src={staticFile(props.videoSrc)}
          muted
          objectFit="cover"
          style={{
            width: "100%",
            height: "100%",
            filter: "brightness(0.48) saturate(1.15)",
          }}
        />
      ) : (
        <AbsoluteFill
          style={{
            background:
              "radial-gradient(circle at 20% 20%, rgba(57,213,255,0.22), transparent 28%), linear-gradient(145deg, #05070a, #10151c)",
          }}
        />
      )}

      <AbsoluteFill
        style={{
          background:
            "linear-gradient(180deg, rgba(5,7,10,0.25) 0%, rgba(5,7,10,0.82) 100%)",
        }}
      />

      <div
        style={{
          position: "absolute",
          inset: 72,
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          fontFamily: "Inter, Geist, Arial, sans-serif",
        }}
      >
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            fontSize: 30,
            fontWeight: 900,
          }}
        >
          <span>{brandLabel(props.brand)}</span>
          <span style={{ color: theme.cyan }}>CODEX CUT</span>
        </div>

        <div>
          <div
            style={{
              color: theme.amber,
              fontSize: 42,
              fontWeight: 850,
              marginBottom: 24,
            }}
          >
            {props.hook || "Creator analysis"}
          </div>
          <div
            style={{
              maxWidth: 900,
              color: theme.text,
              fontSize: 112,
              lineHeight: 0.9,
              fontWeight: 950,
              letterSpacing: 0,
              textTransform: "uppercase",
            }}
          >
            {props.title}
          </div>
        </div>

        <div
          style={{
            width: "100%",
            height: 8,
            background: `linear-gradient(90deg, ${theme.cyan}, ${theme.amber})`,
          }}
        />
      </div>
    </AbsoluteFill>
  );
};
