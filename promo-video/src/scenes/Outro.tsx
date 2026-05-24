import { useCurrentFrame, interpolate, Easing } from "remotion";

const accent = "#2563eb";

export const Outro: React.FC = () => {
  const frame = useCurrentFrame();

  const scale = interpolate(frame, [0, 25], [0.8, 1], {
    easing: Easing.bezier(0.16, 1, 0.3, 1),
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const opacity = interpolate(frame, [0, 25], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  const btnOpacity = interpolate(frame, [20, 40], [0, 1], {
    easing: Easing.bezier(0.16, 1, 0.3, 1),
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  const btnY = interpolate(frame, [20, 40], [30, 0], {
    easing: Easing.bezier(0.16, 1, 0.3, 1),
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  const bgGlow = interpolate(frame, [0, 30], [0, 0.6], {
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
          width: 700,
          height: 700,
          borderRadius: "50%",
          background: `radial-gradient(circle, rgba(37,99,235,0.1) 0%, transparent 70%)`,
          top: "50%",
          left: "50%",
          transform: "translate(-50%, -50%)",
          opacity: bgGlow,
        }}
      />

      <div
        style={{
          opacity,
          transform: `scale(${scale})`,
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
        }}
      >
        <p
          style={{
            fontSize: 20,
            color: accent,
            fontWeight: 500,
            margin: "0 0 12px",
            textTransform: "uppercase",
            letterSpacing: 3,
          }}
        >
          Let's Work Together
        </p>

        <h2
          style={{
            fontSize: 52,
            fontWeight: 700,
            color: "#fff",
            margin: 0,
            letterSpacing: "-1px",
            textAlign: "center",
          }}
        >
          Build Something
          <br />
          Amazing
        </h2>

        <div
          style={{
            marginTop: 48,
            padding: "14px 40px",
            background: accent,
            borderRadius: 10,
            opacity: btnOpacity,
            transform: `translateY(${btnY}px)`,
          }}
        >
          <span
            style={{
              color: "#fff",
              fontSize: 18,
              fontWeight: 600,
            }}
          >
            Contact Me
          </span>
        </div>
      </div>
    </div>
  );
};
