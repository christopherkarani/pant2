import { useCurrentFrame, useVideoConfig, interpolate, spring, Sequence } from "remotion";
import { MetricBar } from "./MetricBar";

export const InsightCard: React.FC = () => {
  const frame = useCurrentFrame(); // local: 0 = global 105
  const { fps } = useVideoConfig();

  const slideSpring = spring({
    frame,
    fps,
    config: { damping: 20, stiffness: 180 },
  });
  const translateX = interpolate(slideSpring, [0, 1], [100, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const cardOpacity = interpolate(frame, [0, 8], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  const headerOpacity = interpolate(frame, [8, 18], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const headerTranslateY = interpolate(frame, [8, 20], [8, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  const detailOpacity = interpolate(frame, [16, 28], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const detailTranslateY = interpolate(frame, [16, 28], [6, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  const dividerWidth = interpolate(frame, [30, 48], [0, 100], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  const metricLabelOpacity = interpolate(frame, [40, 52], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  return (
    <div
      style={{
        position: "absolute",
        right: 0,
        top: 0,
        width: "42%",
        height: "100%",
        display: "flex",
        alignItems: "center",
        padding: "64px 64px 64px 38px",
        boxSizing: "border-box",
        transform: `translateX(${translateX}%)`,
        opacity: cardOpacity,
      }}
    >
      <div
        style={{
          width: "100%",
          background: "rgba(255,255,255,0.04)",
          border: "1px solid rgba(255,255,255,0.08)",
          borderRadius: 26,
          padding: "45px 38px",
          boxSizing: "border-box",
          position: "relative",
          overflow: "hidden",
        }}
      >
        {/* ★ Pattern Detected header */}
        <div
          style={{
            opacity: headerOpacity,
            transform: `translateY(${headerTranslateY}px)`,
            marginBottom: 22,
          }}
        >
          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: 10,
              marginBottom: 6,
            }}
          >
            <span style={{ color: "#FFB088", fontSize: 19 }}>★</span>
            <span
              style={{
                fontFamily: "monospace",
                fontSize: 16,
                color: "#FFB088",
                textTransform: "uppercase",
                letterSpacing: "0.16em",
              }}
            >
              Pattern Detected
            </span>
          </div>
          <div
            style={{
              fontFamily: "serif",
              fontSize: 26,
              color: "rgba(232,230,225,0.92)",
              lineHeight: 1.35,
            }}
          >
            Excessive hold time linked to billing escalations
          </div>
        </div>

        {/* Detail lines */}
        <div
          style={{
            opacity: detailOpacity,
            transform: `translateY(${detailTranslateY}px)`,
            marginBottom: 29,
          }}
        >
          <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
            {[
              { label: "Avg hold time", value: "2.3 min" },
              { label: "Affected convos", value: "47 sessions" },
            ].map(({ label, value }) => (
              <div
                key={label}
                style={{
                  display: "flex",
                  justifyContent: "space-between",
                  alignItems: "center",
                }}
              >
                <span
                  style={{
                    fontFamily: "monospace",
                    fontSize: 18,
                    color: "rgba(232,230,225,0.38)",
                  }}
                >
                  {label}
                </span>
                <span
                  style={{
                    fontFamily: "monospace",
                    fontSize: 18,
                    color: "rgba(232,230,225,0.75)",
                    fontWeight: "600",
                  }}
                >
                  {value}
                </span>
              </div>
            ))}
          </div>
        </div>

        {/* Divider */}
        <div
          style={{
            height: 1,
            background: "rgba(255,255,255,0.08)",
            marginBottom: 29,
            overflow: "hidden",
          }}
        >
          <div
            style={{
              height: "100%",
              width: `${dividerWidth}%`,
              background: "rgba(255,255,255,0.08)",
            }}
          />
        </div>

        {/* Metric label */}
        <div
          style={{
            opacity: metricLabelOpacity,
            fontFamily: "monospace",
            fontSize: 16,
            color: "rgba(232,230,225,0.3)",
            textTransform: "uppercase",
            letterSpacing: "0.14em",
            marginBottom: 19,
          }}
        >
          Projected impact
        </div>

        <Sequence from={50} layout="none">
          <MetricBar
            label="Resolution Rate"
            basePercent={62}
            targetPercent={89}
            startFrame={0}
            showDelta
            deltaLabel="↑27%"
            deltaFrame={45}
            accentColor="#FFB088"
          />
        </Sequence>

        <Sequence from={65} layout="none">
          <MetricBar
            label="CSAT Score"
            basePercent={71}
            targetPercent={84}
            startFrame={0}
            showDelta
            deltaLabel="↑13%"
            deltaFrame={40}
            accentColor="#4DA6FF"
          />
        </Sequence>
      </div>
    </div>
  );
};
