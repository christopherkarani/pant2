import { useCurrentFrame, useVideoConfig, interpolate, spring } from "remotion";

const LINES = [
  { role: "User", text: "Hi, I need help with my account billing." },
  { role: "Agent", text: "Of course! Can you verify your account email?" },
  { role: "User", text: "It's alex@company.com. Been waiting 8 minutes." },
  { role: "Agent", text: "I see your account. Let me review the charges." },
  { role: "User", text: "This is my third time calling about this charge." },
  { role: "Agent", text: "I understand. Let me escalate to billing now." },
  { role: "User", text: "The hold time: 4 min each call is unacceptable." },
  { role: "Agent", text: "I sincerely apologize. Resolving this right now." },
];

const PROBLEM_LINE_INDICES = new Set([2, 6]);

const FRAMES_PER_LINE = 10;
const LOCK_FRAME = 70;

export const TranscriptPanel: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const currentScanLine =
    frame >= LOCK_FRAME
      ? 6
      : Math.min(Math.floor(frame / FRAMES_PER_LINE), 6);

  const lineStartFrame = currentScanLine * FRAMES_PER_LINE;
  const cursorProgress = interpolate(
    frame,
    [lineStartFrame, lineStartFrame + FRAMES_PER_LINE],
    [0, 1],
    { extrapolateLeft: "clamp", extrapolateRight: "clamp" }
  );

  const cursorBaseOpacity = interpolate(frame, [82, 92], [1, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  const pulseMagnitude = interpolate(frame, [75, 90], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const pulseValue =
    0.55 + 0.35 * Math.sin(((frame - 75) * Math.PI) / 14) * pulseMagnitude;

  const tagProgress = spring({ frame: frame - 90, fps, config: { damping: 20, stiffness: 200 } });
  const tagOpacity = interpolate(tagProgress, [0, 1], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const tagTranslateY = interpolate(tagProgress, [0, 1], [6, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  return (
    <div style={{ position: "relative", height: "100%" }}>
      {/* Panel header */}
      <div
        style={{
          fontFamily: "monospace",
          fontSize: 16,
          color: "rgba(232,230,225,0.3)",
          letterSpacing: "0.18em",
          textTransform: "uppercase",
          marginBottom: 32,
        }}
      >
        Live Transcript · Session #4471
      </div>

      {/* Transcript lines */}
      <div style={{ position: "relative" }}>
        {LINES.map((line, i) => {
          const appearFrame = i * 8;
          const lineOpacity = interpolate(
            frame,
            [appearFrame, appearFrame + 10],
            [0, 1],
            { extrapolateLeft: "clamp", extrapolateRight: "clamp" }
          );

          const isProblem = PROBLEM_LINE_INDICES.has(i);
          const hitFrame = (i + 1) * FRAMES_PER_LINE;
          const highlightProgress = isProblem
            ? spring({
                frame: frame - hitFrame,
                fps,
                config: { damping: 15, stiffness: 200 },
              })
            : 0;
          const borderOpacity = isProblem
            ? Math.min(1, highlightProgress)
            : 0;

          const isLine6 = i === 6;
          const effectiveBorderOpacity = isLine6 && frame >= 75
            ? pulseValue
            : borderOpacity;

          const isCursorOnLine = currentScanLine === i && frame < 90;

          return (
            <div
              key={i}
              style={{
                opacity: lineOpacity,
                position: "relative",
                marginBottom: 21,
                paddingLeft: 16,
                paddingTop: 5,
                paddingBottom: 5,
                borderLeft: `2px solid rgba(255,176,136,${effectiveBorderOpacity})`,
              }}
            >
              {isCursorOnLine && (
                <div
                  style={{
                    position: "absolute",
                    left: 0,
                    top: 0,
                    bottom: 0,
                    width: `${cursorProgress * 100}%`,
                    background: "rgba(255,176,136,0.1)",
                    borderRadius: 3,
                  }}
                />
              )}

              <div
                style={{
                  fontFamily: "monospace",
                  fontSize: 18,
                  lineHeight: 1.55,
                  color:
                    line.role === "User"
                      ? "rgba(232,230,225,0.75)"
                      : "rgba(232,230,225,0.42)",
                }}
              >
                <span
                  style={{
                    color:
                      line.role === "User"
                        ? "#4DA6FF"
                        : "rgba(232,230,225,0.28)",
                    marginRight: 11,
                    fontSize: 14,
                    textTransform: "uppercase",
                    letterSpacing: "0.12em",
                  }}
                >
                  {line.role}
                </span>
                {line.text}
              </div>
            </div>
          );
        })}
      </div>

      {/* "★ Root cause identified" tag */}
      {frame >= 88 && (
        <div
          style={{
            position: "absolute",
            bottom: 0,
            left: 0,
            opacity: tagOpacity,
            transform: `translateY(${tagTranslateY}px)`,
            display: "flex",
            alignItems: "center",
            gap: 10,
            fontFamily: "monospace",
            fontSize: 18,
            color: "#FFB088",
            background: "rgba(255,176,136,0.08)",
            border: "1px solid rgba(255,176,136,0.2)",
            borderRadius: 10,
            padding: "10px 19px",
          }}
        >
          ★ Root cause identified
        </div>
      )}
    </div>
  );
};
