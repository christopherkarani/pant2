import { useCurrentFrame, useVideoConfig, interpolate, spring } from "remotion";

const BADGES = [
  { label: "FRUSTRATED", color: "#FFB088", delayFrame: 80 },
  { label: "BILLING ISSUE", color: "#4DA6FF", delayFrame: 95 },
  { label: "CHURN RISK", color: "rgba(232,230,225,0.6)", delayFrame: 110 },
];

export const EmotionBadges: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  return (
    <div
      style={{
        display: "flex",
        flexDirection: "column",
        gap: 10,
        position: "absolute",
        top: 83,
        left: 45,
      }}
    >
      {BADGES.map((badge) => {
        if (frame < badge.delayFrame) return null;

        const localFrame = frame - badge.delayFrame;
        const progress = spring({
          frame: localFrame,
          fps,
          config: { damping: 14, stiffness: 220 },
        });

        const scale = interpolate(progress, [0, 1], [0.6, 1], {
          extrapolateLeft: "clamp",
          extrapolateRight: "clamp",
        });
        const opacity = interpolate(progress, [0, 1], [0, 1], {
          extrapolateLeft: "clamp",
          extrapolateRight: "clamp",
        });

        return (
          <div
            key={badge.label}
            style={{
              opacity,
              transform: `scale(${scale})`,
              transformOrigin: "left center",
              display: "inline-flex",
              alignItems: "center",
              gap: 8,
              background: "rgba(0,0,0,0.45)",
              border: `1px solid ${badge.color}`,
              borderRadius: 6,
              padding: "5px 13px",
              backdropFilter: "blur(4px)",
            }}
          >
            <div
              style={{
                width: 8,
                height: 8,
                borderRadius: "50%",
                background: badge.color,
                flexShrink: 0,
              }}
            />
            <span
              style={{
                fontFamily: "monospace",
                fontSize: 14,
                color: badge.color,
                textTransform: "uppercase",
                letterSpacing: "0.12em",
                whiteSpace: "nowrap",
              }}
            >
              {badge.label}
            </span>
          </div>
        );
      })}
    </div>
  );
};
