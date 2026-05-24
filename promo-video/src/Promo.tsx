import { AbsoluteFill, Sequence } from "remotion";
import { Hero } from "./scenes/Hero";
import { About } from "./scenes/About";
import { Projects } from "./scenes/Projects";
import { Contact } from "./scenes/Contact";
import { Outro } from "./scenes/Outro";

export const Promo: React.FC = () => {
  return (
    <AbsoluteFill style={{ backgroundColor: "#0f172a" }}>
      <Sequence from={0} durationInFrames={75}>
        <Hero />
      </Sequence>
      <Sequence from={75} durationInFrames={75}>
        <About />
      </Sequence>
      <Sequence from={150} durationInFrames={150}>
        <Projects />
      </Sequence>
      <Sequence from={300} durationInFrames={75}>
        <Contact />
      </Sequence>
      <Sequence from={375} durationInFrames={75}>
        <Outro />
      </Sequence>
    </AbsoluteFill>
  );
};
