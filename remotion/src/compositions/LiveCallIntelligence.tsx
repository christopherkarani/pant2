import {
  AbsoluteFill,
  Sequence,
  useCurrentFrame,
  useVideoConfig,
  interpolate,
} from "remotion";
import { WaveformPanel } from "../components/WaveformPanel";
import { TranscriptFeed } from "../components/TranscriptFeed";
import { EmotionBadges } from "../components/EmotionBadges";
import { ResolutionCard } from "../components/ResolutionCard";

const BG = "#111114";

export const LiveCallIntelligence: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const globalOpacity = interpolate(frame, [340, 360], [1, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  const shimmerX = interpolate(frame, [338, 358], [-60, 160], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  const transcriptOpacity = interpolate(frame, [120, 130], [1, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  return (
    <AbsoluteFill
      style={{
        background: BG,
        fontFamily: "monospace",
        opacity: globalOpacity,
      }}
    >
      {/* Left panel: WaveformPanel + EmotionBadges */}
      <div
        style={{
          position: "absolute",
          left: 0,
          top: 0,
          width: "50%",
          height: "100%",
          borderRight: "1px solid rgba(255,255,255,0.06)",
          boxSizing: "border-box",
        }}
      >
        <WaveformPanel />
        <EmotionBadges />
      </div>

      {/* Right panel: TranscriptFeed → ResolutionCard */}
      <div
        style={{
          position: "absolute",
          right: 0,
          top: 0,
          width: "50%",
          height: "100%",
        }}
      >
        <div style={{ opacity: transcriptOpacity, height: "100%" }}>
          <TranscriptFeed />
        </div>

        <Sequence from={130} layout="none">
          <ResolutionCard />
        </Sequence>
      </div>

      {/* Shimmer */}
      {frame >= 338 && (
        <div
          style={{
            position: "absolute",
            left: 0,
            top: 0,
            right: 0,
            bottom: 0,
            background: `linear-gradient(
              90deg,
              transparent ${shimmerX - 40}%,
              rgba(255,255,255,0.03) ${shimmerX}%,
              transparent ${shimmerX + 40}%
            )`,
            pointerEvents: "none",
          }}
        />
      )}

      {/* Attribution bar */}
      <div
        style={{
          position: "absolute",
          bottom: 26,
          left: 70,
          right: 70,
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          opacity: interpolate(frame, [20, 40], [0, 0.35], {
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
          }),
        }}
      >
        <span
          style={{
            fontFamily: "monospace",
            fontSize: 14,
            color: "rgba(232,230,225,0.4)",
            letterSpacing: "0.15em",
            textTransform: "uppercase",
          }}
        >
          Live Call Intelligence · AI Voice Analysis
        </span>
        <span
          style={{
            fontFamily: "monospace",
            fontSize: 14,
            color: "rgba(232,230,225,0.2)",
          }}
        >
          {Math.round((frame / 360) * 100)}%
        </span>
      </div>
    </AbsoluteFill>
  );
};
