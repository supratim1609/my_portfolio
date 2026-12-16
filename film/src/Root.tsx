import React from "react";
import { Composition } from "remotion";
import { ProductFilm } from "./ProductFilm";
import { BuiltForThePace } from "./BuiltForThePace";

export const RemotionRoot: React.FC = () => {
  return (
    <>
      <Composition
        id="ProductFilm"
        component={ProductFilm}
        durationInFrames={1800}
        fps={30}
        width={1920}
        height={1080}
      />
      <Composition
        id="BuiltForThePaceLandscape"
        component={BuiltForThePace}
        durationInFrames={1440}
        fps={24}
        width={1920}
        height={1080}
        defaultProps={{ orientation: "landscape" as const }}
      />
      <Composition
        id="BuiltForThePaceVertical"
        component={BuiltForThePace}
        durationInFrames={1500}
        fps={30}
        width={1080}
        height={1920}
        defaultProps={{ orientation: "vertical" as const }}
      />
    </>
  );
};
