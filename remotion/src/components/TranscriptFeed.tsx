import { useCurrentFrame, interpolate } from "remotion";

const LINES = [
  {
    speaker: "AGENT",
    text: "Thanks for calling support, how can I help you today?",
    startFrame: 0,
    endFrame: 45,
  },
  {
    speaker: "USER",
    text: "Hi, I was charged twice for my subscription this month.",
    startFrame: 48,
    endFrame: 90,
  },
  {
    speaker: "USER",
    text: "It happened last month too. I'm really frustrated right now.",
    startFrame: 100,
    endFrame: 135,
  },
  {
    speaker: "AGENT",
    text: "I completely understand. I'm issuing the refund now.",
    startFrame: 210,
    endFrame: 240,
  },
];

export const TranscriptFeed: React.FC = () => {
  const frame = useCurrentFrame();

  return (
    <div
      style={{
        width: "100%",
        height: "100%",
        display: "flex",
        flexDirection: "column",
        padding: "38px 45px",
        boxSizing: "border-box",
      }}
    >
      {/* Header */}
      <div
        style={{
          fontFamily: "monospace",
          fontSize: 14,
          color: "rgba(232,230,225,0.28)",
          letterSpacing: "0.18em",
          textTransform: "uppercase",
          marginBottom: 29,
        }}
      >
        Session · EN-US · 2m 14s
      </div>

      {/* Dialogue lines */}
      <div style={{ display: "flex", flexDirection: "column", gap: 22 }}>
        {LINES.map((line, i) => {
          if (frame < line.startFrame) return null;

          const charCount = line.text.length;
          const charsVisible = Math.round(
            interpolate(frame, [line.startFrame, line.endFrame], [0, charCount], {
              extrapolateLeft: "clamp",
              extrapolateRight: "clamp",
            })
          );
          const visibleText = line.text.slice(0, charsVisible);

          const rowOpacity = interpolate(
            frame,
            [line.startFrame, line.startFrame + 6],
            [0, 1],
            { extrapolateLeft: "clamp", extrapolateRight: "clamp" }
          );

          const isAgent = line.speaker === "AGENT";

          return (
            <div
              key={i}
              style={{
                opacity: rowOpacity,
                paddingLeft: 16,
                borderLeft: `2px solid ${
                  isAgent ? "rgba(77,166,255,0.3)" : "rgba(232,230,225,0.12)"
                }`,
              }}
            >
              <span
                style={{
                  fontFamily: "monospace",
                  fontSize: 14,
                  textTransform: "uppercase",
                  letterSpacing: "0.12em",
                  color: isAgent ? "#4DA6FF" : "rgba(232,230,225,0.5)",
                  marginRight: 11,
                }}
              >
                {line.speaker}
              </span>
              <span
                style={{
                  fontFamily: "monospace",
                  fontSize: 18,
                  color: isAgent
                    ? "rgba(232,230,225,0.6)"
                    : "rgba(232,230,225,0.85)",
                  lineHeight: 1.55,
                }}
              >
                {visibleText}
                {charsVisible < charCount && (
                  <span
                    style={{
                      opacity: Math.sin(frame * 0.3) > 0 ? 1 : 0,
                      color: "rgba(232,230,225,0.4)",
                    }}
                  >
                    |
                  </span>
                )}
              </span>
            </div>
          );
        })}
      </div>
    </div>
  );
};
