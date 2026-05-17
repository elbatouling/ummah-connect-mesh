import { AbsoluteFill, useCurrentFrame, interpolate, spring, useVideoConfig } from "remotion";
import { COLORS } from "../theme";

export const SceneIntro = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const logoIn = spring({ frame, fps, config: { damping: 14 } });
  const titleY = interpolate(frame, [20, 60], [40, 0], { extrapolateRight: "clamp" });
  const titleO = interpolate(frame, [20, 60], [0, 1], { extrapolateRight: "clamp" });
  const subO = interpolate(frame, [50, 90], [0, 1], { extrapolateRight: "clamp" });
  const fadeOut = interpolate(frame, [130, 150], [1, 0], { extrapolateRight: "clamp" });

  // Mesh nodes
  const nodes = Array.from({ length: 18 }).map((_, i) => {
    const a = (i / 18) * Math.PI * 2;
    const r = 280 + (i % 3) * 60;
    return { x: Math.cos(a) * r, y: Math.sin(a) * r, i };
  });

  return (
    <AbsoluteFill style={{ opacity: fadeOut, alignItems: "center", justifyContent: "center" }}>
      <svg width="1920" height="1080" style={{ position: "absolute", inset: 0 }}>
        {nodes.map((n) => {
          const appear = interpolate(frame, [10 + n.i * 2, 30 + n.i * 2], [0, 1], { extrapolateRight: "clamp" });
          return (
            <g key={n.i} transform={`translate(${960 + n.x} ${540 + n.y})`} opacity={appear}>
              <line x1="0" y1="0" x2={-n.x} y2={-n.y} stroke={COLORS.emeraldGlow} strokeWidth="1" strokeOpacity="0.25" strokeDasharray="4 4" />
              <circle r="6" fill={COLORS.gold} opacity={0.8} />
            </g>
          );
        })}
      </svg>
      <div style={{ transform: `scale(${logoIn})`, marginBottom: 30, fontSize: 96 }}>🕌</div>
      <h1
        style={{
          transform: `translateY(${titleY}px)`,
          opacity: titleO,
          fontSize: 120,
          fontWeight: 800,
          letterSpacing: -2,
          background: `linear-gradient(135deg, ${COLORS.cream}, ${COLORS.gold})`,
          WebkitBackgroundClip: "text",
          color: "transparent",
          margin: 0,
        }}
      >
        Ummah Mesh
      </h1>
      <p style={{ opacity: subO, marginTop: 24, fontSize: 32, color: COLORS.goldLight, letterSpacing: 6, textTransform: "uppercase" }}>
        Connectés. Sans Internet.
      </p>
    </AbsoluteFill>
  );
};
