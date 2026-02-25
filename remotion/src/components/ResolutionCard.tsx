import {
  useCurrentFrame,
  useVideoConfig,
  interpolate,
  spring,
  Sequence,
} from "remotion";
import { MetricBar } from "./MetricBar";

export const ResolutionCard: React.FC = () => {
  const frame = useCurrentFrame(); // local: 0 = global 130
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

  const subtitleOpacity = interpolate(frame, [16, 26], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const subtitleTranslateY = interpolate(frame, [16, 26], [6, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  const dividerWidth = interpolate(frame, [28, 48], [0, 100], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  const toneOpacity = interpolate(frame, [38, 50], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const toneLineWidth = interpolate(frame, [38, 58], [0, 100], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const neutralPulse = 0.7 + 0.3 * Math.sin((frame - 38) * 0.25);

  const actionLabelOpacity = interpolate(frame, [52, 62], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  const chipSpring = spring({
    frame: frame - 60,
    fps,
    config: { damping: 12, stiffness: 200 },
  });
  const chipScale = interpolate(chipSpring, [0, 1], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const chipOpacity = interpolate(frame, [60, 68], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  const handleTimeSeconds = Math.round(
    interpolate(frame - 65, [0, 45], [272, 134], {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
    })
  );
  const handleMinutes = Math.floor(handleTimeSeconds / 60);
  const handleSecs = handleTimeSeconds % 60;
  const handleTimeStr = `${handleMinutes}m ${handleSecs.toString().padStart(2, "0")}s`;

  const handleTimeOpacity = interpolate(frame, [65, 73], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  return (
    <div
      style={{
        position: "absolute",
        right: 0,
        top: 0,
        width: "50%",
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
        {/* ✓ Resolution Path header */}
        <div
          style={{
            opacity: headerOpacity,
            transform: `translateY(${headerTranslateY}px)`,
            marginBottom: 16,
          }}
        >
          <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
            <span style={{ color: "#FFB088", fontSize: 19 }}>✓</span>
            <span
              style={{
                fontFamily: "monospace",
                fontSize: 16,
                color: "#FFB088",
                textTransform: "uppercase",
                letterSpacing: "0.16em",
              }}
            >
              Resolution Path
            </span>
          </div>
        </div>

        {/* Subtitle */}
        <div
          style={{
            opacity: subtitleOpacity,
            transform: `translateY(${subtitleTranslateY}px)`,
            marginBottom: 29,
          }}
        >
          <div
            style={{
              fontFamily: "monospace",
              fontSize: 19,
              color: "rgba(232,230,225,0.7)",
              lineHeight: 1.4,
            }}
          >
            Duplicate charge · Refund eligible
          </div>
        </div>

        {/* Divider */}
        <div
          style={{
            height: 1,
            background: "rgba(255,255,255,0.06)",
            marginBottom: 26,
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

        {/* Tone progression row */}
        <div style={{ opacity: toneOpacity, marginBottom: 29 }}>
          <div
            style={{
              fontFamily: "monospace",
              fontSize: 14,
              color: "rgba(232,230,225,0.3)",
              textTransform: "uppercase",
              letterSpacing: "0.14em",
              marginBottom: 16,
            }}
          >
            Sentiment arc
          </div>
          <div
            style={{
              position: "relative",
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
            }}
          >
            <div
              style={{
                position: "absolute",
                left: 13,
                right: 13,
                top: "50%",
                height: 1,
                background: "rgba(232,230,225,0.08)",
                transform: "translateY(-50%)",
              }}
            />
            <div
              style={{
                position: "absolute",
                left: 13,
                top: "50%",
                height: 1,
                width: `${toneLineWidth}%`,
                background: "rgba(255,176,136,0.35)",
                transform: "translateY(-50%)",
              }}
            />

            {[
              { label: "Frustrated", color: "#FFB088", active: false },
              { label: "Neutral", color: "rgba(232,230,225,0.6)", active: true },
              { label: "Satisfied", color: "#4DA6FF", active: false },
            ].map((tone) => (
              <div
                key={tone.label}
                style={{
                  display: "flex",
                  flexDirection: "column",
                  alignItems: "center",
                  gap: 8,
                  zIndex: 1,
                }}
              >
                <div
                  style={{
                    width: 16,
                    height: 16,
                    borderRadius: "50%",
                    background: tone.color,
                    opacity: tone.active ? neutralPulse : 0.5,
                    boxShadow: tone.active
                      ? `0 0 ${13 * neutralPulse}px ${tone.color}`
                      : "none",
                  }}
                />
                <span
                  style={{
                    fontFamily: "monospace",
                    fontSize: 13,
                    color: tone.active ? tone.color : "rgba(232,230,225,0.3)",
                    textTransform: "uppercase",
                    letterSpacing: "0.1em",
                    whiteSpace: "nowrap",
                  }}
                >
                  {tone.label}
                </span>
              </div>
            ))}
          </div>
        </div>

        {/* Second divider */}
        <div
          style={{
            height: 1,
            background: "rgba(255,255,255,0.06)",
            marginBottom: 26,
            opacity: toneOpacity,
          }}
        />

        {/* Recommended action label */}
        <div
          style={{
            opacity: actionLabelOpacity,
            fontFamily: "monospace",
            fontSize: 14,
            color: "rgba(232,230,225,0.3)",
            textTransform: "uppercase",
            letterSpacing: "0.14em",
            marginBottom: 16,
          }}
        >
          Recommended action
        </div>

        {/* Action chip */}
        {frame >= 60 && (
          <div
            style={{
              opacity: chipOpacity,
              transform: `scale(${chipScale})`,
              transformOrigin: "left center",
              marginBottom: 32,
            }}
          >
            <span
              style={{
                display: "inline-flex",
                alignItems: "center",
                gap: 8,
                fontFamily: "monospace",
                fontSize: 18,
                color: "#FFB088",
                background: "rgba(255,176,136,0.1)",
                border: "1px solid rgba(255,176,136,0.25)",
                borderRadius: 10,
                padding: "8px 16px",
              }}
            >
              ↺ Issue full refund + goodwill credit
            </span>
          </div>
        )}

        {/* Metric rows */}
        {frame >= 65 && (
          <div style={{ opacity: handleTimeOpacity }}>
            <div
              style={{
                display: "flex",
                justifyContent: "space-between",
                alignItems: "center",
                marginBottom: 22,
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
                Handle Time
              </span>
              <span
                style={{
                  fontFamily: "monospace",
                  fontSize: 21,
                  fontWeight: "700",
                  color: "rgba(232,230,225,0.9)",
                }}
              >
                {handleTimeStr}
              </span>
            </div>

            <Sequence from={0} layout="none">
              <MetricBar
                label="CSAT"
                basePercent={68}
                targetPercent={87}
                startFrame={0}
                showDelta
                deltaLabel="↑19%"
                deltaFrame={45}
                accentColor="#FFB088"
              />
            </Sequence>
          </div>
        )}
      </div>
    </div>
  );
};
