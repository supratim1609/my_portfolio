import React from "react";
import { AbsoluteFill, interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";

export const Scene06Closing: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  // Beat 1 (48-53s / 0-150f): "GOOD TECHNOLOGY SHOULD FEEL INEVITABLE."
  const beat1In = spring({ frame: frame - 10, fps, config: { damping: 26, stiffness: 85 } });
  const beat1Out = interpolate(frame, [130, 152], [1, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  // Beat 2 (53-56.5s / 150-255f): SUPRATIM DHARA / Building what comes next.
  const beat2In = spring({ frame: frame - 155, fps, config: { damping: 26, stiffness: 85 } });
  const beat2Out = interpolate(frame, [242, 264], [1, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  // Beat 3 (56.5-60s / 255-360f): supratimdev.qzz.io
  const beat3In = spring({ frame: frame - 262, fps, config: { damping: 28, stiffness: 90 } });
  const beat3Out = interpolate(frame, [342, 360], [1, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  return (
    <AbsoluteFill
      style={{
        backgroundColor: "#050506",
        justifyContent: "center",
        alignItems: "center",
        fontFamily: "-apple-system, BlinkMacSystemFont, 'SF Pro Display', 'Plus Jakarta Sans', sans-serif",
      }}
    >
      {frame < 156 && (
        <div
          style={{
            position: "absolute",
            opacity: beat1In * beat1Out,
            transform: `translateY(${interpolate(beat1In, [0, 1], [18, 0])}px)`,
            textAlign: "center",
          }}
        >
          <p
            style={{
              margin: 0,
              color: "#F2EFE9",
              fontSize: 72,
              fontWeight: 600,
              letterSpacing: "-0.035em",
              lineHeight: 1.06,
            }}
          >
            GOOD TECHNOLOGY
            <br />
            SHOULD FEEL <span style={{ color: "#EE4B3E" }}>INEVITABLE.</span>
          </p>
        </div>
      )}

      {frame >= 150 && frame < 268 && (
        <div
          style={{
            position: "absolute",
            opacity: beat2In * beat2Out,
            transform: `translateY(${interpolate(beat2In, [0, 1], [16, 0])}px)`,
            textAlign: "center",
          }}
        >
          <p
            style={{
              margin: 0,
              color: "#F2EFE9",
              fontSize: 76,
              fontWeight: 600,
              letterSpacing: "-0.03em",
            }}
          >
            SUPRATIM DHARA
          </p>
          <p
            style={{
              margin: "18px 0 0 0",
              color: "#8E8C86",
              fontSize: 30,
              fontWeight: 400,
              letterSpacing: "0.04em",
            }}
          >
            Building what comes next.
          </p>
        </div>
      )}

      {frame >= 258 && (
        <div
          style={{
            position: "absolute",
            opacity: beat3In * beat3Out,
            textAlign: "center",
          }}
        >
          <p
            style={{
              margin: 0,
              color: "#F2EFE9",
              fontSize: 44,
              fontWeight: 500,
              letterSpacing: "0.08em",
            }}
          >
            supratimdev.qzz.io
          </p>
        </div>
      )}
    </AbsoluteFill>
  );
};
