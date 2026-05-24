import { useCurrentFrame, interpolate, Easing } from "remotion";

const accent = "#2563eb";
const textMuted = "#94a3b8";
const border = "#334155";

export const Contact: React.FC = () => {
  const frame = useCurrentFrame();

  const slideUp = interpolate(frame, [0, 20], [50, 0], {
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

  const emailOpacity = interpolate(frame, [25, 45], [0, 1], {
    easing: Easing.bezier(0.16, 1, 0.3, 1),
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const emailY = interpolate(frame, [25, 45], [30, 0], {
    easing: Easing.bezier(0.16, 1, 0.3, 1),
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  const socialOpacity = interpolate(frame, [40, 60], [0, 1], {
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
        padding: 60,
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
        Get In Touch
      </h2>

      <div
        style={{
          width: lineWidth,
          height: 4,
          background: accent,
          borderRadius: 2,
          marginBottom: 32,
        }}
      />

      <p
        style={{
          fontSize: 18,
          color: textMuted,
          margin: "0 0 28px",
          opacity,
          transform: `translateY(${slideUp}px)`,
        }}
      >
        Have a project in mind or just want to say hi?
      </p>

      <div
        style={{
          display: "inline-flex",
          alignItems: "center",
          gap: 12,
          padding: "16px 32px",
          border: `2px solid ${accent}`,
          borderRadius: 12,
          opacity: emailOpacity,
          transform: `translateY(${emailY}px)`,
        }}
      >
        <span style={{ fontSize: 20 }}>&#9993;</span>
        <span
          style={{ fontSize: 18, color: accent, fontWeight: 500 }}
        >
          nanayawamponsah905@email.com
        </span>
      </div>

      <div
        style={{
          display: "flex",
          gap: 20,
          marginTop: 40,
          opacity: socialOpacity,
        }}
      >
        {["GitHub", "LinkedIn", "Twitter"].map((s) => (
          <div
            key={s}
            style={{
              width: 52,
              height: 52,
              borderRadius: "50%",
              border: `1px solid ${border}`,
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              fontSize: 13,
              color: textMuted,
              fontWeight: 600,
            }}
          >
            {s[0]}
          </div>
        ))}
      </div>
    </div>
  );
};
