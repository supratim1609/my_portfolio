import React from "react";
import { AbsoluteFill, interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";

const STATEMENTS = [
  { text: "From an idea to an architecture.", start: 0, end: 80 },
  { text: "From an architecture to a system.", start: 78, end: 160 },
  { text: "From a system to something real.", start: 158, end: 240 },
];

export const Scene03Philosophy: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const sceneFade =
    interpolate(frame, [0, 16], [0, 1], { extrapolateRight: "clamp" }) *
    interpolate(frame, [222, 240], [1, 0], {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
    });

  // Architectural line-drawing progress
  const pathProgress = interpolate(frame, [10, 210], [1200, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const gridShift = interpolate(frame, [0, 240], [0, -30]);

  return (
    <AbsoluteFill
      style={{
        backgroundColor: "#0A0A0C",
        opacity: sceneFade,
        fontFamily: "-apple-system, BlinkMacSystemFont, 'SF Pro Display', 'Plus Jakarta Sans', sans-serif",
      }}
    >
      {/* Subtle architectural grid */}
      <svg
        width="1920"
        height="1080"
        viewBox="0 0 1920 1080"
        style={{
          position: "absolute",
          inset: 0,
          transform: `translateY(${gridShift}px)`,
        }}
      >
        {/* Fine vertical & horizontal structural lines */}
        {[320, 640, 960, 1280, 1600].map((x) => (
          <line
            key={x}
            x1={x}
            y1={0}
            x2={x}
            y2={1140}
            stroke="rgba(242,239,233,0.05)"
            strokeWidth={1}
          />
        ))}
        {[270, 540, 810].map((y) => (
          <line
            key={y}
            x1={0}
            y1={y}
            x2={1920}
            y2={y}
            stroke="rgba(242,239,233,0.05)"
            strokeWidth={1}
          />
        ))}

        {/* Abstract system topology path */}
        <path
          d="M 240 760 L 580 760 L 740 540 L 1180 540 L 1340 320 L 1680 320"
          fill="none"
          stroke="rgba(238, 75, 62, 0.35)"
          strokeWidth={1.5}
          strokeDasharray={1200}
          strokeDashoffset={pathProgress}
        />
        <circle cx={580} cy={760} r={4} fill="rgba(242,239,233,0.4)" />
        <circle cx={960} cy={540} r={5} fill="#EE4B3E" />
        <circle cx={1340} cy={320} r={4} fill="rgba(242,239,233,0.4)" />
      </svg>

      {/* Three-beat typographic cadence */}
      <AbsoluteFill style={{ justifyContent: "center", alignItems: "center" }}>
        {STATEMENTS.map((s) => {
          const inProgress = spring({
            frame: frame - s.start - 6,
            fps,
            config: { damping: 24, stiffness: 95 },
          });
          const outOpacity = interpolate(frame, [s.end - 16, s.end], [1, 0], {
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
          });
          const opacity = inProgress * outOpacity;
          const y = interpolate(inProgress, [0, 1], [22, 0]);

          if (frame < s.start || frame > s.end) return null;

          return (
            <div
              key={s.text}
              style={{
                position: "absolute",
                opacity,
                transform: `translateY(${y}px)`,
                textAlign: "center",
                padding: "0 140px",
              }}
            >
              <p
                style={{
                  margin: 0,
                  color: "#F2EFE9",
                  fontSize: 64,
                  fontWeight: 500,
                  letterSpacing: "-0.03em",
                  lineHeight: 1.15,
                }}
              >
                {s.text}
              </p>
            </div>
          );
        })}
      </AbsoluteFill>
    </AbsoluteFill>
  );
};
