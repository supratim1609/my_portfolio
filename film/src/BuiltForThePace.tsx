import React from "react";
import {
  AbsoluteFill,
  Audio,
  Img,
  interpolate,
  spring,
  staticFile,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";

interface Props {
  orientation?: "landscape" | "vertical";
}

const FONT =
  "-apple-system, BlinkMacSystemFont, 'SF Pro Display', 'Plus Jakarta Sans', sans-serif";

export const BuiltForThePace: React.FC<Props> = ({ orientation = "landscape" }) => {
  const frame = useCurrentFrame();
  const { fps, durationInFrames } = useVideoConfig();
  const isV = orientation === "vertical";

  // Normalize current time to 0..60s narrative timeline
  const t = (frame / durationInFrames) * 60.0;

  const audioFile = isV ? "trailer-vertical.wav" : "trailer-landscape.wav";

  // Subtle film grain overlay opacity
  const grainOffset = (frame * 17) % 100;

  return (
    <AbsoluteFill
      style={{
        backgroundColor: "#040405",
        fontFamily: FONT,
        overflow: "hidden",
      }}
    >
      <Audio src={staticFile(audioFile)} />

      {/* SCENE 1: LIGHTS OUT (0 - 6s) */}
      {t < 6.0 && (
        <AbsoluteFill
          style={{
            backgroundColor: "#040405",
            justifyContent: "center",
            alignItems: "center",
            padding: isV ? "0 64px" : "0 140px",
          }}
        >
          {/* Red starting light pulse */}
          <div
            style={{
              position: "absolute",
              width: isV ? 500 : 800,
              height: isV ? 500 : 800,
              borderRadius: "50%",
              background: "radial-gradient(circle, rgba(238,75,62,0.16), transparent 65%)",
              opacity: interpolate(t, [0.5, 2.5, 5.2, 6.0], [0, 0.85, 0.85, 0], {
                extrapolateLeft: "clamp",
                extrapolateRight: "clamp",
              }),
            }}
          />

          {/* Imperceptible rapid flashes */}
          {((t >= 1.8 && t < 1.92) || (t >= 2.7 && t < 2.82)) && (
            <Img
              src={staticFile(t < 2.2 ? "screens/work-flockml.png" : "screens/work-rivet.png")}
              style={{
                position: "absolute",
                inset: 0,
                width: "100%",
                height: "100%",
                objectFit: "cover",
                opacity: 0.22,
                filter: "contrast(1.4) grayscale(0.4)",
              }}
            />
          )}

          <p
            style={{
              margin: 0,
              color: "#F2EFE9",
              fontSize: isV ? 64 : 68,
              fontWeight: 600,
              letterSpacing: "-0.03em",
              textAlign: "center",
              lineHeight: 1.08,
              opacity:
                interpolate(t, [1.2, 2.0], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" }) *
                interpolate(t, [4.8, 5.4], [1, 0], { extrapolateLeft: "clamp", extrapolateRight: "clamp" }),
            }}
          >
            EVERYTHING STARTS SOMEWHERE.
          </p>
        </AbsoluteFill>
      )}

      {/* SCENE 2: THE DRIVER (6 - 13s) */}
      {t >= 6.0 && t < 13.0 && (
        <AbsoluteFill>
          <Img
            src={staticFile("trailer/talk1.jpg")}
            style={{
              width: "100%",
              height: "100%",
              objectFit: "cover",
              objectPosition: isV ? "center 25%" : "center center",
              transform: `scale(${interpolate(t, [6.0, 13.0], [1.05, 1.15])})`,
              filter: "contrast(1.2) brightness(0.65) saturate(0.8)",
            }}
          />
          <AbsoluteFill
            style={{
              background:
                "linear-gradient(to top, rgba(4,4,5,0.92) 12%, rgba(4,4,5,0.35) 55%, rgba(4,4,5,0.8) 100%)",
              justifyContent: isV ? "flex-end" : "center",
              alignItems: "center",
              padding: isV ? "0 64px 260px 64px" : "0 120px",
            }}
          >
            <p
              style={{
                margin: 0,
                color: "#F2EFE9",
                fontSize: isV ? 74 : 84,
                fontWeight: 700,
                letterSpacing: "-0.035em",
                textAlign: "center",
                lineHeight: 1.02,
                opacity: interpolate(t, [6.4, 7.2, 12.2, 13.0], [0, 1, 1, 0], {
                  extrapolateLeft: "clamp",
                  extrapolateRight: "clamp",
                }),
              }}
            >
              NOT HERE TO FOLLOW{" "}
              <span style={{ color: "#EE4B3E" }}>THE GRID.</span>
            </p>
          </AbsoluteFill>
        </AbsoluteFill>
      )}

      {/* SCENE 3: THE BUILD (13 - 25s) */}
      {t >= 13.0 && t < 25.0 && (
        <AbsoluteFill style={{ backgroundColor: "#060608" }}>
          {[
            {
              title: "BECHOHUB",
              sub: "Building a new way to connect businesses.",
              img: "screens/home.png",
              s: 13.0,
              e: 16.0,
            },
            {
              title: "FLOCKML",
              sub: "Rethinking distributed AI infrastructure.",
              img: "screens/work-flockml.png",
              s: 16.0,
              e: 19.0,
            },
            {
              title: "RIVET",
              sub: "Engineering backend performance.",
              img: "screens/work-rivet.png",
              s: 19.0,
              e: 22.0,
            },
            {
              title: "PRODUCTION SYSTEMS",
              sub: "55,000+ registrations. 47,000+ QR scans.",
              img: "screens/work-qr.png",
              s: 22.0,
              e: 25.0,
            },
          ].map((item) => {
            if (t < item.s || t >= item.e) return null;
            const lt = t - item.s;
            const scale = interpolate(lt, [0, 3.0], [1.02, 1.1]);
            return (
              <AbsoluteFill key={item.title}>
                <Img
                  src={staticFile(item.img)}
                  style={{
                    width: "100%",
                    height: "100%",
                    objectFit: "cover",
                    objectPosition: isV ? "center top" : "center center",
                    transform: `scale(${scale})`,
                    filter: "contrast(1.12) brightness(0.5)",
                  }}
                />
                <AbsoluteFill
                  style={{
                    background:
                      "linear-gradient(to top, rgba(4,4,5,0.94) 18%, rgba(4,4,5,0.4) 60%, rgba(4,4,5,0.85) 100%)",
                    justifyContent: "flex-end",
                    padding: isV ? "0 64px 240px 64px" : "0 120px 120px 120px",
                  }}
                >
                  <span
                    style={{
                      color: "#EE4B3E",
                      fontSize: isV ? 22 : 18,
                      fontWeight: 600,
                      letterSpacing: "0.24em",
                      marginBottom: 12,
                    }}
                  >
                    {item.title}
                  </span>
                  <h2
                    style={{
                      margin: 0,
                      color: "#F2EFE9",
                      fontSize: isV ? 60 : 68,
                      fontWeight: 600,
                      letterSpacing: "-0.03em",
                      lineHeight: 1.06,
                      maxWidth: isV ? "100%" : 1100,
                    }}
                  >
                    {item.sub}
                  </h2>
                </AbsoluteFill>
              </AbsoluteFill>
            );
          })}
        </AbsoluteFill>
      )}

      {/* SCENE 4: UNDER PRESSURE (25 - 38s) */}
      {t >= 25.0 && t < 38.0 && (
        <AbsoluteFill
          style={{
            backgroundColor: "#040405",
            transform: `translate(${Math.sin(frame * 1.9) * 3}px, ${Math.cos(frame * 2.3) * 2}px)`,
          }}
        >
          {[
            { word: "BUILD.", img: "screens/work-flockml.png", s: 25.0, e: 28.0 },
            { word: "BREAK.", img: "screens/work-rivet.png", s: 28.0, e: 31.0 },
            { word: "RETHINK.", img: "screens/work-qr.png", s: 31.0, e: 34.0 },
            { word: "REBUILD.", img: "trailer/talk2.jpg", s: 34.0, e: 38.0 },
          ].map((b) => {
            if (t < b.s || t >= b.e) return null;
            const lt = t - b.s;
            const wordSpring = spring({
              frame: Math.round(lt * fps),
              fps,
              config: { damping: 18, stiffness: 160 },
            });
            return (
              <AbsoluteFill key={b.word}>
                <Img
                  src={staticFile(b.img)}
                  style={{
                    width: "100%",
                    height: "100%",
                    objectFit: "cover",
                    transform: `scale(${interpolate(lt, [0, 3.0], [1.08, 1.22])})`,
                    filter: "contrast(1.3) brightness(0.42) saturate(0.75)",
                  }}
                />
                <AbsoluteFill
                  style={{
                    justifyContent: "center",
                    alignItems: "center",
                    background: "radial-gradient(circle, transparent 25%, rgba(4,4,5,0.85) 100%)",
                  }}
                >
                  <span
                    style={{
                      color: b.word === "BREAK." ? "#EE4B3E" : "#F2EFE9",
                      fontSize: isV ? 140 : 180,
                      fontWeight: 800,
                      letterSpacing: "-0.05em",
                      transform: `scale(${interpolate(wordSpring, [0, 1], [1.18, 1])})`,
                      opacity: wordSpring,
                    }}
                  >
                    {b.word}
                  </span>
                </AbsoluteFill>
              </AbsoluteFill>
            );
          })}
        </AbsoluteFill>
      )}

      {/* SCENE 5: FULL THROTTLE (38 - 51s) */}
      {t >= 38.0 && t < 51.0 && (
        <AbsoluteFill style={{ backgroundColor: "#050506" }}>
          {(() => {
            const imgs = [
              "trailer/talk2.jpg",
              "screens/work-flockml.png",
              "screens/work-rivet.png",
              "screens/work-qr.png",
              "trailer/talk1.jpg",
              "screens/home.png",
            ];
            const idx = Math.floor((t - 38.0) / 1.1) % imgs.length;
            return (
              <Img
                src={staticFile(imgs[idx])}
                style={{
                  width: "100%",
                  height: "100%",
                  objectFit: "cover",
                  transform: `scale(${interpolate((t - 38.0) % 1.1, [0, 1.1], [1.04, 1.14])})`,
                  filter: "contrast(1.2) brightness(0.45)",
                }}
              />
            );
          })()}

          <AbsoluteFill
            style={{
              justifyContent: "center",
              alignItems: "center",
              padding: isV ? "0 64px" : "0 140px",
              background: "rgba(4,4,5,0.45)",
            }}
          >
            <p
              style={{
                margin: 0,
                color: "#F2EFE9",
                fontSize: isV ? 68 : 76,
                fontWeight: 700,
                letterSpacing: "-0.035em",
                textAlign: "center",
                lineHeight: 1.04,
                opacity: interpolate(t, [40.0, 41.2, 50.2, 51.0], [0, 1, 1, 0], {
                  extrapolateLeft: "clamp",
                  extrapolateRight: "clamp",
                }),
              }}
            >
              THE NEXT VERSION IS{" "}
              <span style={{ color: "#EE4B3E" }}>ALWAYS IN PROGRESS.</span>
            </p>
          </AbsoluteFill>
        </AbsoluteFill>
      )}

      {/* SCENE 6: THE FINISH (51 - 60s) */}
      {t >= 51.0 && (
        <AbsoluteFill
          style={{
            backgroundColor: "#040405",
            justifyContent: "center",
            alignItems: "center",
            padding: isV ? "0 64px" : "0 140px",
          }}
        >
          {t < 56.5 ? (
            <div
              style={{
                textAlign: "center",
                opacity: interpolate(t, [51.3, 52.2, 55.8, 56.5], [0, 1, 1, 0], {
                  extrapolateLeft: "clamp",
                  extrapolateRight: "clamp",
                }),
              }}
            >
              <h1
                style={{
                  margin: 0,
                  color: "#F2EFE9",
                  fontSize: isV ? 82 : 104,
                  fontWeight: 700,
                  letterSpacing: "-0.035em",
                  lineHeight: 1,
                }}
              >
                SUPRATIM DHARA
              </h1>
              <p
                style={{
                  margin: "24px 0 0 0",
                  color: "#EE4B3E",
                  fontSize: isV ? 24 : 24,
                  fontWeight: 500,
                  letterSpacing: "0.2em",
                  lineHeight: 1.5,
                }}
              >
                SOFTWARE ENGINEER. SYSTEMS BUILDER. TECHNICAL FOUNDER.
              </p>
            </div>
          ) : (
            <div
              style={{
                textAlign: "center",
                opacity: interpolate(t, [56.5, 57.3, 59.3, 60.0], [0, 1, 1, 0], {
                  extrapolateLeft: "clamp",
                  extrapolateRight: "clamp",
                }),
              }}
            >
              <p
                style={{
                  margin: 0,
                  color: "#F2EFE9",
                  fontSize: isV ? 64 : 74,
                  fontWeight: 700,
                  letterSpacing: "-0.03em",
                }}
              >
                BUILT FOR WHAT&apos;S NEXT.
              </p>
              <p
                style={{
                  margin: "24px 0 0 0",
                  color: "#8E8C86",
                  fontSize: isV ? 30 : 32,
                  letterSpacing: "0.1em",
                }}
              >
                supratimdev.qzz.io
              </p>
            </div>
          )}
        </AbsoluteFill>
      )}

      {/* Subtle controlled film grain */}
      <div
        style={{
          position: "absolute",
          inset: 0,
          pointerEvents: "none",
          opacity: 0.035,
          backgroundImage: `radial-gradient(#fff ${grainOffset % 2 === 0 ? "0.5px" : "0.4px"}, transparent 0)`,
          backgroundSize: "3px 3px",
        }}
      />
    </AbsoluteFill>
  );
};
