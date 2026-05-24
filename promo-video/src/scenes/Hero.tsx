import { useCurrentFrame, interpolate, Easing } from "remotion";

const accent = "#2563eb";
const textMuted = "#94a3b8";

export const Hero: React.FC = () => {
  const frame = useCurrentFrame();

  const logoScale = interpolate(frame, [0, 20], [0, 1], {
    easing: Easing.bezier(0.16, 1, 0.3, 1),
    extrapolateRight: "clamp",
  });

  const titleOpacity = interpolate(frame, [15, 35], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const titleY = interpolate(frame, [15, 35], [40, 0], {
    easing: Easing.bezier(0.16, 1, 0.3, 1),
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  const tagOpacity = interpolate(frame, [30, 50], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const tagY = interpolate(frame, [30, 50], [30, 0], {
    easing: Easing.bezier(0.16, 1, 0.3, 1),
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  const subOpacity = interpolate(frame, [45, 65], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  const bgGlow = interpolate(frame, [0, 30], [0, 1], {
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
        padding: 60,
        position: "relative",
        overflow: "hidden",
      }}
    >
      <div
        style={{
          position: "absolute",
          width: 600,
          height: 600,
          borderRadius: "50%",
          background: `radial-gradient(circle, rgba(37,99,235,0.08) 0%, transparent 70%)`,
          top: "50%",
          left: "50%",
          transform: "translate(-50%, -50%)",
          opacity: bgGlow,
        }}
      />

      <div
        style={{
          width: 100,
          height: 100,
          borderRadius: "50%",
          background: accent,
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          marginBottom: 32,
          transform: `scale(${logoScale})`,
          boxShadow: "0 0 0 6px rgba(37,99,235,0.25)",
        }}
      >
        <span style={{ fontSize: 36, fontWeight: 700, color: "#fff" }}>NY</span>
      </div>

      <h1
        style={{
          fontSize: 56,
          fontWeight: 700,
          color: "#fff",
          letterSpacing: "-1.5px",
          margin: 0,
          opacity: titleOpacity,
          transform: `translateY(${titleY}px)`,
          textAlign: "center",
        }}
      >
        Nana Yaw Amponsah
      </h1>

      <p
        style={{
          fontSize: 22,
          color: accent,
          fontWeight: 500,
          margin: "12px 0 6px",
          opacity: tagOpacity,
          transform: `translateY(${tagY}px)`,
        }}
      >
        Web Developer · Student · Designer
      </p>

      <p
        style={{
          fontSize: 16,
          color: textMuted,
          margin: 0,
          opacity: subOpacity,
        }}
      >
        Building clean, modern web experiences
      </p>
    </div>
  );
};
