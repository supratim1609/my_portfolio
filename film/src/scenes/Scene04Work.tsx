import React from "react";
import {
  AbsoluteFill,
  Img,
  interpolate,
  spring,
  staticFile,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";

interface ProjectBeat {
  id: string;
  index: string;
  title: string;
  subtitle: string;
  detail: string;
  screenshot: string;
  start: number;
  end: number;
  panFrom: [number, number];
  panTo: [number, number];
  scaleFrom: number;
  scaleTo: number;
}

const PROJECTS: ProjectBeat[] = [
  {
    id: "bechohub",
    index: "01",
    title: "BechoHub",
    subtitle: "Commerce Infrastructure · Co-founder & CTO",
    detail: "Real-time inventory services, payment gateway resilience, Node.js, PostgreSQL & AWS.",
    screenshot: "screens/home.png",
    start: 0,
    end: 135,
    panFrom: [0, 0],
    panTo: [-16, -12],
    scaleFrom: 1.0,
    scaleTo: 1.06,
  },
  {
    id: "flockml",
    index: "02",
    title: "FlockML",
    subtitle: "Distributed AI Inference Runtime",
    detail: "30-layer SmolLM2-135M split across two partitions · TLS 1.3 / mTLS · 43/43 tests passing.",
    screenshot: "screens/work-flockml.png",
    start: 135,
    end: 285,
    panFrom: [12, 8],
    panTo: [-18, -14],
    scaleFrom: 1.02,
    scaleTo: 1.08,
  },
  {
    id: "rivet",
    index: "03",
    title: "Rivet",
    subtitle: "High-Performance Dart Backend Framework",
    detail: "Multi-isolate concurrency & prefix trie routing · 35,786 req/s (4.15x faster than Shelf).",
    screenshot: "screens/work-rivet.png",
    start: 285,
    end: 420,
    panFrom: [-10, 10],
    panTo: [14, -14],
    scaleFrom: 1.01,
    scaleTo: 1.07,
  },
  {
    id: "qr",
    index: "04",
    title: "Production Flutter & QR Systems",
    subtitle: "High-Concurrency Event Infrastructure",
    detail: "55,000+ registrations & 47,000+ scans in 3 days · 200,000+ QR-pass infrastructure.",
    screenshot: "screens/work-qr.png",
    start: 420,
    end: 540,
    panFrom: [10, 6],
    panTo: [-14, -10],
    scaleFrom: 1.0,
    scaleTo: 1.06,
  },
];

export const Scene04Work: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const sceneFade =
    interpolate(frame, [0, 14], [0, 1], { extrapolateRight: "clamp" }) *
    interpolate(frame, [524, 540], [1, 0], {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
    });

  return (
    <AbsoluteFill
      style={{
        backgroundColor: "#070709",
        opacity: sceneFade,
        fontFamily: "-apple-system, BlinkMacSystemFont, 'SF Pro Display', 'Plus Jakarta Sans', sans-serif",
      }}
    >
      {PROJECTS.map((proj) => {
        if (frame < proj.start || frame >= proj.end) return null;

        const local = frame - proj.start;
        const dur = proj.end - proj.start;

        const enter = spring({ frame: local, fps, config: { damping: 26, stiffness: 90 } });
        const exit = interpolate(local, [dur - 14, dur], [1, 0], {
          extrapolateLeft: "clamp",
          extrapolateRight: "clamp",
        });
        const opacity = enter * exit;

        const imgScale = interpolate(local, [0, dur], [proj.scaleFrom, proj.scaleTo]);
        const imgX = interpolate(local, [0, dur], [proj.panFrom[0], proj.panTo[0]]);
        const imgY = interpolate(local, [0, dur], [proj.panFrom[1], proj.panTo[1]]);
        const frameY = interpolate(enter, [0, 1], [34, 0]);

        return (
          <AbsoluteFill
            key={proj.id}
            style={{
              opacity,
              padding: "78px 110px",
              display: "flex",
              flexDirection: "column",
              justifyContent: "space-between",
            }}
          >
            {/* Subtle overhead studio light */}
            <div
              style={{
                position: "absolute",
                inset: 0,
                background:
                  "radial-gradient(1200px circle at 62% 28%, rgba(242,239,233,0.06), transparent 62%)",
                pointerEvents: "none",
              }}
            />

            {/* Top editorial header */}
            <div
              style={{
                display: "flex",
                justifyContent: "space-between",
                alignItems: "flex-end",
                borderBottom: "1px solid rgba(242,239,233,0.14)",
                paddingBottom: 24,
              }}
            >
              <div>
                <span
                  style={{
                    color: "#EE4B3E",
                    fontSize: 16,
                    fontWeight: 500,
                    letterSpacing: "0.22em",
                    textTransform: "uppercase",
                    display: "block",
                    marginBottom: 8,
                  }}
                >
                  {proj.index} / {proj.subtitle}
                </span>
                <h2
                  style={{
                    margin: 0,
                    color: "#F2EFE9",
                    fontSize: 58,
                    fontWeight: 600,
                    letterSpacing: "-0.03em",
                    lineHeight: 1.04,
                  }}
                >
                  {proj.title}
                </h2>
              </div>

              <p
                style={{
                  margin: 0,
                  color: "#A09E98",
                  fontSize: 22,
                  fontWeight: 400,
                  maxWidth: 640,
                  textAlign: "right",
                  lineHeight: 1.4,
                }}
              >
                {proj.detail}
              </p>
            </div>

            {/* Hardware-style dark metallic UI showcase frame */}
            <div
              style={{
                position: "relative",
                flex: 1,
                marginTop: 36,
                borderRadius: 16,
                border: "1px solid rgba(242,239,233,0.18)",
                backgroundColor: "#0C0C0D",
                overflow: "hidden",
                boxShadow: "0 40px 100px rgba(0,0,0,0.85)",
                transform: `translateY(${frameY}px)`,
              }}
            >
              <Img
                src={staticFile(proj.screenshot)}
                style={{
                  width: "100%",
                  height: "100%",
                  objectFit: "cover",
                  objectPosition: "top center",
                  transform: `scale(${imgScale}) translate(${imgX}px, ${imgY}px)`,
                }}
              />
              {/* Subtle vignette along bottom edge */}
              <div
                style={{
                  position: "absolute",
                  inset: 0,
                  background:
                    "linear-gradient(to top, rgba(7,7,9,0.55) 0%, transparent 25%)",
                  pointerEvents: "none",
                }}
              />
            </div>
          </AbsoluteFill>
        );
      })}
    </AbsoluteFill>
  );
};
