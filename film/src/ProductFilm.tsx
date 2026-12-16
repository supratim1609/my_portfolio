import React from "react";
import { AbsoluteFill, Audio, Sequence, staticFile } from "remotion";
import { Scene01Opening } from "./scenes/Scene01Opening";
import { Scene02Intro } from "./scenes/Scene02Intro";
import { Scene03Philosophy } from "./scenes/Scene03Philosophy";
import { Scene04Work } from "./scenes/Scene04Work";
import { Scene05Experience } from "./scenes/Scene05Experience";
import { Scene06Closing } from "./scenes/Scene06Closing";

export const ProductFilm: React.FC = () => {
  return (
    <AbsoluteFill style={{ backgroundColor: "#050506" }}>
      <Audio src={staticFile("soundtrack.wav")} />

      <Sequence from={0} durationInFrames={150}>
        <Scene01Opening />
      </Sequence>

      <Sequence from={150} durationInFrames={210}>
        <Scene02Intro />
      </Sequence>

      <Sequence from={360} durationInFrames={240}>
        <Scene03Philosophy />
      </Sequence>

      <Sequence from={600} durationInFrames={540}>
        <Scene04Work />
      </Sequence>

      <Sequence from={1140} durationInFrames={300}>
        <Scene05Experience />
      </Sequence>

      <Sequence from={1440} durationInFrames={360}>
        <Scene06Closing />
      </Sequence>
    </AbsoluteFill>
  );
};
