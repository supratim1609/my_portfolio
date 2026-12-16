import React from "react";
import { AbsoluteFill, interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";

export const Scene01Opening: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  // Subtle ambient spotlight sweep across absolute darkness
  const lightOpacity = interpolate(frame, [0, 35, 130, 150], [0, 0.55, 0.55, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const lightX = interpolate(frame, [0, 150], [42, 58]);

  // Line 1: 0.6s (18f) -> 2.7s (81f)
  const line1In = spring({ frame: frame - 18, fps, config: { damping: 24, stiffness: 90 } });
  const line1Out = interpolate(frame, [68, 84], [1, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const line1Opacity = line1In * line1Out;
  const line1Y = interpolate(line1In, [0, 1], [18, 0]);

  // Line 2: 2.9s (87f) -> 5.0s (150f)
  const line2In = spring({ frame: frame - 87, fps, config: { damping: 24, stiffness: 90 } });
  const line2Out = interpolate(frame, [136, 150], [1, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const line2Opacity = line2In * line2Out;
  const line2Y = interpolate(line2In, [0, 1], [18, 0]);

  return (
    <AbsoluteFill
      style={{
        backgroundColor: "#050506",
        justifyContent: "center",
        alignItems: "center",
        fontFamily: "-apple-system, BlinkMacSystemFont, 'SF Pro Display', 'Plus Jakarta Sans', sans-serif",
      }}
    >
      <div
        style={{
          position: "absolute",
          inset: 0,
          background: `radial-gradient(900px circle at ${lightX}% 48%, rgba(255,255,255,0.065), transparent 65%)`,
          opacity: lightOpacity,
        }}
      />

      {frame < 86 && (
        <div
          style={{
            position: "absolute",
            opacity: line1Opacity,
            transform: `translateY(${line1Y}px)`,
            textAlign: "center",
            padding: "0 120px",
          }}
        >
          <p
            style={{
              color: "#F2EFE9",
              fontSize: 58,
              fontWeight: 400,
              letterSpacing: "-0.025em",
              lineHeight: 1.2,
              margin: 0,
            }}
          >
            Technology is not just about what you build.
          </p>
        </div>
      )}

      {frame >= 82 && (
        <div
          style={{
            position: "absolute",
            opacity: line2Opacity,
            transform: `translateY(${line2Y}px)`,
            textAlign: "center",
            padding: "0 120px",
          }}
        >
          <p
            style={{
              color: "#F2EFE9",
              fontSize: 64,
              fontWeight: 500,
              letterSpacing: "-0.03em",
              lineHeight: 1.2,
              margin: 0,
            }}
          >
            It&apos;s about what you make{" "}
            <span style={{ color: "#EE4B3E", fontWeight: 500 }}>possible.</span>
          </p>
        </div>
      )}
    </AbsoluteFill>
  );
};
