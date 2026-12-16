import React from "react";
import { AbsoluteFill, interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";

const PILLARS = [
  "Product architecture.",
  "Engineering leadership.",
  "Scalable applications.",
  "Real-world systems.",
  "Startup execution.",
];

const ROLES = [
  { org: "BechoHub", role: "Co-founder & CTO" },
  { org: "Calverts Digital Technologies", role: "Chief Technology Officer" },
  { org: "PegMan", role: "Founding Mobile Engineer" },
  { org: "FlutterCon India 2026", role: "Speaker" },
];

export const Scene05Experience: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const sceneFade =
    interpolate(frame, [0, 16], [0, 1], { extrapolateRight: "clamp" }) *
    interpolate(frame, [280, 300], [1, 0], {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
    });

  return (
    <AbsoluteFill
      style={{
        backgroundColor: "#09090B",
        opacity: sceneFade,
        padding: "110px 140px",
        display: "flex",
        flexDirection: "row",
        justifyContent: "space-between",
        alignItems: "center",
        fontFamily: "-apple-system, BlinkMacSystemFont, 'SF Pro Display', 'Plus Jakarta Sans', sans-serif",
      }}
    >
      {/* Left: Beyond Code */}
      <div style={{ width: "56%" }}>
        <p
          style={{
            margin: "0 0 28px 0",
            color: "#EE4B3E",
            fontSize: 16,
            fontWeight: 500,
            letterSpacing: "0.24em",
            textTransform: "uppercase",
          }}
        >
          Beyond Code
        </p>

        <div style={{ display: "flex", flexDirection: "column", gap: 18 }}>
          {PILLARS.map((pillar, i) => {
            const delay = 12 + i * 16;
            const prog = spring({
              frame: frame - delay,
              fps,
              config: { damping: 24, stiffness: 90 },
            });
            return (
              <div
                key={pillar}
                style={{
                  opacity: prog,
                  transform: `translateY(${interpolate(prog, [0, 1], [20, 0])}px)`,
                  color: i === 0 || i === 4 ? "#F2EFE9" : "#C6C3BC",
                  fontSize: 54,
                  fontWeight: 500,
                  letterSpacing: "-0.03em",
                  lineHeight: 1.08,
                }}
              >
                {pillar}
              </div>
            );
          })}
        </div>
      </div>

      {/* Right: Leadership Ledger */}
      <div
        style={{
          width: "38%",
          borderLeft: "1px solid rgba(242,239,233,0.14)",
          paddingLeft: 56,
          display: "flex",
          flexDirection: "column",
          gap: 34,
        }}
      >
        {ROLES.map((r, i) => {
          const delay = 40 + i * 20;
          const prog = spring({
            frame: frame - delay,
            fps,
            config: { damping: 26, stiffness: 85 },
          });
          return (
            <div
              key={r.org}
              style={{
                opacity: prog,
                transform: `translateX(${interpolate(prog, [0, 1], [20, 0])}px)`,
              }}
            >
              <div
                style={{
                  color: "#F2EFE9",
                  fontSize: 28,
                  fontWeight: 500,
                  letterSpacing: "-0.02em",
                }}
              >
                {r.org}
              </div>
              <div
                style={{
                  color: "#8E8C86",
                  fontSize: 17,
                  marginTop: 4,
                  letterSpacing: "0.04em",
                }}
              >
                {r.role}
              </div>
            </div>
          );
        })}
      </div>
    </AbsoluteFill>
  );
};
