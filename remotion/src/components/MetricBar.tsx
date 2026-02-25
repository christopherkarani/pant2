import { useCurrentFrame, useVideoConfig, interpolate, spring } from "remotion";

type MetricBarProps = {
  label: string;
  basePercent: number;
  targetPercent: number;
  startFrame: number;
  showDelta?: boolean;
  deltaLabel?: string;
  deltaFrame?: number;
  accentColor?: string;
};

export const MetricBar: React.FC<MetricBarProps> = ({
  label,
  basePercent,
  targetPercent,
  startFrame,
  showDelta = false,
  deltaLabel = "",
  deltaFrame = 0,
  accentColor = "#FFB088",
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const fillSpring = spring({
    frame: frame - startFrame,
    fps,
    config: { damping: 200 },
  });
  const barWidth = interpolate(fillSpring, [0, 1], [0, targetPercent], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  const displayNumber = Math.round(
    interpolate(
      Math.min(1, Math.max(0, fillSpring)),
      [0, 1],
      [basePercent, targetPercent]
    )
  );

  const badgeSpring = spring({
    frame: frame - deltaFrame,
    fps,
    config: { damping: 8 },
  });
  const badgeScale = interpolate(badgeSpring, [0, 1], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const badgeOpacity = interpolate(frame, [deltaFrame, deltaFrame + 8], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  return (
    <div style={{ marginBottom: 26 }}>
      {/* Label row */}
      <div
        style={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          marginBottom: 10,
        }}
      >
        <span
          style={{
            fontFamily: "monospace",
            fontSize: 16,
            color: "rgba(232,230,225,0.4)",
            textTransform: "uppercase",
            letterSpacing: "0.14em",
          }}
        >
          {label}
        </span>

        <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
          <span
            style={{
              fontFamily: "monospace",
              fontSize: 21,
              fontWeight: "700",
              color: "rgba(232,230,225,0.9)",
            }}
          >
            {displayNumber}%
          </span>

          {showDelta && frame >= deltaFrame && (
            <span
              style={{
                fontFamily: "monospace",
                fontSize: 16,
                fontWeight: "700",
                color: "#4DA6FF",
                background: "rgba(77,166,255,0.12)",
                border: "1px solid rgba(77,166,255,0.25)",
                borderRadius: 6,
                padding: "3px 8px",
                opacity: badgeOpacity,
                transform: `scale(${badgeScale})`,
                transformOrigin: "right center",
              }}
            >
              {deltaLabel}
            </span>
          )}
        </div>
      </div>

      {/* Track */}
      <div
        style={{
          height: 6,
          background: "rgba(255,255,255,0.06)",
          borderRadius: 3,
          overflow: "hidden",
        }}
      >
        <div
          style={{
            height: "100%",
            width: `${barWidth}%`,
            background: accentColor,
            borderRadius: 3,
          }}
        />
      </div>
    </div>
  );
};
