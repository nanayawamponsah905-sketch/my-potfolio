import { useCurrentFrame, interpolate, Easing } from "remotion";

const accent = "#2563eb";
const bgCard = "#1e293b";
const textMuted = "#94a3b8";
const border = "#334155";

const projects = [
  {
    icon: "</>",
    title: "Portfolio Website",
    desc: "A personal portfolio website built with HTML and CSS.",
    tag: "HTML & CSS",
  },
  {
    icon: "=",
    title: "Calculator App",
    desc: "A simple calculator made using JavaScript.",
    tag: "JavaScript",
  },
];

export const Projects: React.FC = () => {
  const frame = useCurrentFrame();

  const headingY = interpolate(frame, [0, 20], [40, 0], {
    easing: Easing.bezier(0.16, 1, 0.3, 1),
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const headingOpa = interpolate(frame, [0, 20], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  const lineWidth = interpolate(frame, [10, 25], [0, 60], {
    easing: Easing.bezier(0.16, 1, 0.3, 1),
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  const cardOpa = (i: number) =>
    interpolate(frame, [30 + i * 20, 50 + i * 20], [0, 1], {
      easing: Easing.bezier(0.16, 1, 0.3, 1),
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
    });
  const cardY = (i: number) =>
    interpolate(frame, [30 + i * 20, 50 + i * 20], [40, 0], {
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
          opacity: headingOpa,
          transform: `translateY(${headingY}px)`,
        }}
      >
        Projects
      </h2>

      <div
        style={{
          width: lineWidth,
          height: 4,
          background: accent,
          borderRadius: 2,
          marginBottom: 48,
        }}
      />

      <div
        style={{
          display: "flex",
          gap: 28,
          flexWrap: "wrap",
          justifyContent: "center",
        }}
      >
        {projects.map((p, i) => (
          <div
            key={i}
            style={{
              width: 380,
              background: bgCard,
              border: `1px solid ${border}`,
              borderRadius: 16,
              padding: 36,
              opacity: cardOpa(i),
              transform: `translateY(${cardY(i)}px)`,
            }}
          >
            <div
              style={{
                width: 52,
                height: 52,
                borderRadius: 12,
                background: "rgba(37,99,235,0.12)",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                fontSize: 22,
                fontWeight: 700,
                color: accent,
                marginBottom: 18,
              }}
            >
              {p.icon}
            </div>
            <h3
              style={{
                fontSize: 22,
                fontWeight: 600,
                color: "#fff",
                margin: "0 0 8px",
              }}
            >
              {p.title}
            </h3>
            <p
              style={{
                fontSize: 15,
                color: textMuted,
                lineHeight: 1.6,
                margin: "0 0 18px",
              }}
            >
              {p.desc}
            </p>
            <span
              style={{
                display: "inline-block",
                padding: "5px 14px",
                background: "rgba(37,99,235,0.1)",
                color: accent,
                borderRadius: 20,
                fontSize: 13,
                fontWeight: 500,
              }}
            >
              {p.tag}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
};
