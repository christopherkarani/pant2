import {
  AbsoluteFill,
  Sequence,
  useCurrentFrame,
  useVideoConfig,
  interpolate,
} from "remotion";
import { TranscriptPanel } from "../components/TranscriptPanel";
import { PatternCounter } from "../components/PatternCounter";
import { InsightCard } from "../components/InsightCard";

const BG = "#111114";
const BORDER = "rgba(255,255,255,0.08)";

const Divider: React.FC<{ opacity: number }> = ({ opacity }) => (
  <div
    style={{
      position: "absolute",
      left: "57%",
      top: 64,
      bottom: 64,
      width: 1,
      background: BORDER,
      opacity,
    }}
  />
);

export const ImproveAsYouGo: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const globalOpacity = interpolate(frame, [338, 360], [1, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  const dividerOpacity = interpolate(frame, [115, 135], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  const shimmerX = interpolate(frame, [330, 358], [-60, 160], {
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
      {/* Left panel */}
      <div
        style={{
          position: "absolute",
          left: 0,
          top: 0,
          width: "57%",
          height: "100%",
          padding: "70px 64px 70px 70px",
          boxSizing: "border-box",
        }}
      >
        <div style={{ position: "relative" }}>
          <PatternCounter />
          <div style={{ height: 83 }} />
        </div>

        <TranscriptPanel />
      </div>

      <Divider opacity={dividerOpacity} />

      {/* Right panel */}
      <Sequence from={105} layout="none">
        <InsightCard />
      </Sequence>

      {/* Shimmer */}
      {frame >= 330 && (
        <div
          style={{
            position: "absolute",
            left: "57%",
            top: 0,
            right: 0,
            bottom: 0,
            background: `linear-gradient(
              90deg,
              transparent ${shimmerX - 40}%,
              rgba(255,255,255,0.04) ${shimmerX}%,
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
          Smart Insights · AI Pattern Analysis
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
