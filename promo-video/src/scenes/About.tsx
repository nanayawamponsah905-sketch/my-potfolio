import { useCurrentFrame, interpolate, Easing } from "remotion";

const textMuted = "#94a3b8";

export const About: React.FC = () => {
  const frame = useCurrentFrame();

  const slideUp = interpolate(frame, [0, 20], [60, 0], {
    easing: Easing.bezier(0.16, 1, 0.3, 1),
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const opacity = interpolate(frame, [0, 20], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  const lineWidth = interpolate(frame, [10, 25], [0, 60], {
    easing: Easing.bezier(0.16, 1, 0.3, 1),
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  return (
    <div
      style={{
        flex: 1,
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        padding: 80,
      }}
    >
      <h2
        style={{
          fontSize: 44,
          fontWeight: 700,
          color: "#fff",
          margin: "0 0 16px",
          opacity,
          transform: `translateY(${slideUp}px)`,
        }}
      >
        About Me
      </h2>

      <div
        style={{
          width: lineWidth,
          height: 4,
          background: "#2563eb",
          borderRadius: 2,
          marginBottom: 40,
        }}
      />

      <p
        style={{
          fontSize: 20,
          color: textMuted,
          lineHeight: 1.8,
          textAlign: "center",
          maxWidth: 700,
          margin: 0,
          opacity,
          transform: `translateY(${slideUp}px)`,
        }}
      >
        Hello! I'm Nana Yaw — a passionate web developer who loves crafting
        clean, responsive, and user-friendly websites. I'm constantly learning
        new technologies and turning ideas into polished digital experiences.
      </p>
    </div>
  );
};
