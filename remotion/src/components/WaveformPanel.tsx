import { useCurrentFrame, interpolate } from "remotion";

const BAR_CONFIG = [
  // Zone A: quiet (bars 0–8)
  { baseHeight: 16, speed: 0.052, phase: 0.0 },
  { baseHeight: 22, speed: 0.068, phase: 0.8 },
  { baseHeight: 13, speed: 0.044, phase: 1.6 },
  { baseHeight: 29, speed: 0.061, phase: 2.4 },
  { baseHeight: 19, speed: 0.055, phase: 3.2 },
  { baseHeight: 14, speed: 0.071, phase: 4.0 },
  { baseHeight: 26, speed: 0.049, phase: 4.8 },
  { baseHeight: 18, speed: 0.063, phase: 5.6 },
  { baseHeight: 21, speed: 0.057, phase: 0.4 },
  // Zone B: rising (bars 9–18)
  { baseHeight: 35, speed: 0.078, phase: 1.2 },
  { baseHeight: 45, speed: 0.085, phase: 2.0 },
  { baseHeight: 32, speed: 0.072, phase: 2.8 },
  { baseHeight: 51, speed: 0.091, phase: 3.6 },
  { baseHeight: 40, speed: 0.082, phase: 0.6 },
  { baseHeight: 48, speed: 0.076, phase: 1.4 },
  { baseHeight: 38, speed: 0.089, phase: 2.2 },
  { baseHeight: 43, speed: 0.068, phase: 3.0 },
  { baseHeight: 34, speed: 0.094, phase: 3.8 },
  { baseHeight: 46, speed: 0.079, phase: 4.6 },
  // Zone C: peak (bars 19–27)
  { baseHeight: 61, speed: 0.101, phase: 0.9 },
  { baseHeight: 54, speed: 0.095, phase: 1.7 },
  { baseHeight: 64, speed: 0.108, phase: 2.5 },
  { baseHeight: 58, speed: 0.098, phase: 3.3 },
  { baseHeight: 62, speed: 0.112, phase: 4.1 },
  { baseHeight: 56, speed: 0.104, phase: 4.9 },
  { baseHeight: 66, speed: 0.097, phase: 0.3 },
  { baseHeight: 59, speed: 0.109, phase: 1.1 },
  { baseHeight: 53, speed: 0.103, phase: 1.9 },
];

const NUM_BARS = BAR_CONFIG.length;

export const WaveformPanel: React.FC = () => {
  const frame = useCurrentFrame();

  const rampAmplitude = interpolate(frame, [0, 45, 90], [0.3, 0.7, 1.0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const windAmplitude = interpolate(frame, [195, 240], [1.0, 0.3], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const amplitude = frame >= 195 ? windAmplitude : rampAmplitude;

  const orangeOpacity = interpolate(frame, [80, 110], [0, 0.5], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  const intentOpacity = interpolate(frame, [120, 130], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  const scanVisible = frame >= 75 && frame <= 145;
  const scanTop = interpolate(frame, [75, 145], [0, 100], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  return (
    <div
      style={{
        position: "relative",
        width: "100%",
        height: "100%",
        display: "flex",
        flexDirection: "column",
        padding: "38px 45px 32px",
        boxSizing: "border-box",
      }}
    >
      {/* ◉ LIVE label */}
      <div
        style={{
          display: "flex",
          alignItems: "center",
          gap: 8,
          marginBottom: 26,
        }}
      >
        <div
          style={{
            width: 10,
            height: 10,
            borderRadius: "50%",
            background: "#FFB088",
            boxShadow: "0 0 8px rgba(255,176,136,0.6)",
          }}
        />
        <span
          style={{
            fontFamily: "monospace",
            fontSize: 14,
            color: "rgba(232,230,225,0.55)",
            textTransform: "uppercase",
            letterSpacing: "0.18em",
          }}
        >
          LIVE
        </span>
      </div>

      {/* Bar chart area */}
      <div
        style={{
          flex: 1,
          position: "relative",
          display: "flex",
          alignItems: "flex-end",
          gap: 5,
          paddingBottom: 3,
        }}
      >
        {BAR_CONFIG.map((bar, i) => {
          const isLeftHalf = i < NUM_BARS / 2;
          const barAmplitude = 32 * amplitude;
          const height =
            bar.baseHeight +
            Math.sin(frame * bar.speed + bar.phase) * barAmplitude;
          const clampedHeight = Math.max(6, height);

          return (
            <div key={i} style={{ flex: 1, position: "relative" }}>
              {isLeftHalf && (
                <div
                  style={{
                    position: "absolute",
                    bottom: 0,
                    left: 0,
                    right: 0,
                    height: clampedHeight,
                    background: `rgba(255,176,136,${orangeOpacity})`,
                    borderRadius: "2px 2px 0 0",
                    pointerEvents: "none",
                  }}
                />
              )}
              <div
                style={{
                  width: "100%",
                  height: clampedHeight,
                  background: "rgba(232,230,225,0.35)",
                  borderRadius: "2px 2px 0 0",
                  position: "relative",
                }}
              />
            </div>
          );
        })}

        {scanVisible && (
          <div
            style={{
              position: "absolute",
              left: 0,
              right: 0,
              top: `${scanTop}%`,
              height: 1,
              background:
                "linear-gradient(90deg, transparent, rgba(255,176,136,0.4), transparent)",
              pointerEvents: "none",
            }}
          />
        )}
      </div>

      {/* Baseline */}
      <div
        style={{
          height: 1,
          background: "rgba(232,230,225,0.1)",
          marginTop: 3,
        }}
      />

      {/* Intent classified */}
      <div
        style={{
          opacity: intentOpacity,
          marginTop: 16,
          display: "flex",
          alignItems: "center",
          gap: 8,
        }}
      >
        <span
          style={{
            fontFamily: "monospace",
            fontSize: 14,
            color: "#4DA6FF",
            textTransform: "uppercase",
            letterSpacing: "0.14em",
          }}
        >
          ✓ Intent classified
        </span>
      </div>
    </div>
  );
};
