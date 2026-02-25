import { useCurrentFrame, useVideoConfig, interpolate, spring } from "remotion";

export const PatternCounter: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const phase1Count = Math.floor(
    interpolate(frame, [0, 80], [0, 23], {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
    })
  );

  const snapProgress = spring({
    frame: frame - 90,
    fps,
    config: { damping: 16, stiffness: 280 },
  });
  const phase2Count = Math.round(
    23 + (47 - 23) * Math.min(1, Math.max(0, snapProgress))
  );

  const count = frame < 90 ? phase1Count : phase2Count;
  const isLocked = frame >= 90;

  const scaleSpring = spring({
    frame: frame - 88,
    fps,
    config: { damping: 10, stiffness: 200 },
  });
  const scale =
    frame < 88 ? 1 : interpolate(scaleSpring, [0, 1], [0.85, 1]);

  const analyzingOpacity = interpolate(frame, [85, 95], [1, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const foundOpacity = interpolate(frame, [88, 100], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  return (
    <div
      style={{
        position: "absolute",
        top: 0,
        right: 0,
        textAlign: "right",
        transform: `scale(${scale})`,
        transformOrigin: "top right",
      }}
    >
      {!isLocked && (
        <div style={{ opacity: analyzingOpacity }}>
          <div
            style={{
              fontFamily: "monospace",
              fontSize: 16,
              color: "rgba(232,230,225,0.3)",
              letterSpacing: "0.12em",
              textTransform: "uppercase",
              marginBottom: 3,
            }}
          >
            Analyzing...
          </div>
          <div
            style={{
              fontFamily: "monospace",
              fontSize: 35,
              fontWeight: "700",
              color: "rgba(232,230,225,0.9)",
              lineHeight: 1,
            }}
          >
            {count}
            <span
              style={{
                fontSize: 18,
                fontWeight: "400",
                color: "rgba(232,230,225,0.35)",
                marginLeft: 6,
              }}
            >
              patterns
            </span>
          </div>
        </div>
      )}

      {isLocked && (
        <div style={{ opacity: foundOpacity }}>
          <div
            style={{
              fontFamily: "monospace",
              fontSize: 16,
              color: "#FFB088",
              letterSpacing: "0.12em",
              textTransform: "uppercase",
              marginBottom: 3,
            }}
          >
            Scan complete
          </div>
          <div
            style={{
              fontFamily: "monospace",
              fontSize: 35,
              fontWeight: "700",
              color: "#FFB088",
              lineHeight: 1,
            }}
          >
            {phase2Count}
            <span
              style={{
                fontSize: 18,
                fontWeight: "400",
                color: "rgba(255,176,136,0.55)",
                marginLeft: 6,
              }}
            >
              patterns found
            </span>
          </div>
        </div>
      )}
    </div>
  );
};
