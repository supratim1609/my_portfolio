import React from "react";
import { AbsoluteFill, interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";

export const Scene02Intro: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const fadeIn = interpolate(frame, [0, 18], [0, 1], { extrapolateRight: "clamp" });
  const fadeOut = interpolate(frame, [190, 210], [1, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  const nameReveal = spring({ frame: frame - 10, fps, config: { damping: 28, stiffness: 80 } });
  const lineScale = interpolate(frame, [26, 70], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const subReveal = spring({ frame: frame - 55, fps, config: { damping: 26, stiffness: 85 } });

  // Subtle slow camera push
  const scale = interpolate(frame, [0, 210], [0.985, 1.02]);

  return (
    <AbsoluteFill
      style={{
        backgroundColor: "#08080A",
        justifyContent: "center",
        alignItems: "center",
        opacity: fadeIn * fadeOut,
        fontFamily: "-apple-system, BlinkMacSystemFont, 'SF Pro Display', 'Plus Jakarta Sans', sans-serif",
      }}
    >
      {/* Top controlled metallic rim glow */}
      <div
        style={{
          position: "absolute",
          inset: 0,
          background:
            "radial-gradient(1100px circle at 50% 35%, rgba(242,239,233,0.055), transparent 62%)",
        }}
      />

      <div
        style={{
          transform: `scale(${scale})`,
          textAlign: "center",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
        }}
      >
        <div style={{ overflow: "hidden" }}>
          <h1
            style={{
              margin: 0,
              color: "#F2EFE9",
              fontSize: 112,
              fontWeight: 600,
              letterSpacing: `${interpolate(nameReveal, [0, 1], [0.06, -0.035])}em`,
              lineHeight: 1,
              transform: `translateY(${interpolate(nameReveal, [0, 1], [80, 0])}px)`,
            }}
          >
            SUPRATIM DHARA
          </h1>
        </div>

        <div
          style={{
            marginTop: 32,
            height: 1.5,
            width: 320,
            background: "linear-gradient(90deg, transparent, #EE4B3E, transparent)",
            transform: `scaleX(${lineScale})`,
          }}
        />

        <p
          style={{
            marginTop: 28,
            color: "#A09E98",
            fontSize: 32,
            fontWeight: 400,
            letterSpacing: "0.14em",
            textTransform: "uppercase",
            opacity: subReveal,
            transform: `translateY(${interpolate(subReveal, [0, 1], [14, 0])}px)`,
          }}
        >
          Founder. Engineer. Builder.
        </p>
      </div>
    </AbsoluteFill>
  );
};
