import { AbsoluteFill, useCurrentFrame, interpolate, spring, useVideoConfig } from "remotion";
import { COLORS } from "../theme";

export const SceneProblem = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const inO = interpolate(frame, [0, 20], [0, 1], { extrapolateRight: "clamp" });
  const outO = interpolate(frame, [190, 210], [1, 0], { extrapolateRight: "clamp" });

  const stats = [
    { v: "3M+", l: "Pèlerins" },
    { v: "0", l: "Connexion Internet" },
    { v: "75 000", l: "Personnes perdues / an" },
  ];

  return (
    <AbsoluteFill style={{ opacity: inO * outO, padding: 120, justifyContent: "center" }}>
      <div style={{ fontSize: 28, color: COLORS.goldLight, letterSpacing: 8, marginBottom: 20 }}>
        ﹒ HAJJ 2026 ﹒ LA MECQUE ﹒
      </div>
      <h2 style={{ fontSize: 110, fontWeight: 800, color: COLORS.cream, margin: 0, lineHeight: 1.05, maxWidth: 1400 }}>
        Au cœur de la foule,
        <br />
        <span style={{ color: COLORS.danger }}>aucun réseau.</span>
      </h2>

      <div style={{ display: "flex", gap: 60, marginTop: 90 }}>
        {stats.map((s, i) => {
          const sp = spring({ frame: frame - 30 - i * 12, fps, config: { damping: 14 } });
          return (
            <div key={i} style={{ transform: `translateY(${(1 - sp) * 30}px)`, opacity: sp }}>
              <div style={{ fontSize: 88, fontWeight: 800, color: COLORS.gold }}>{s.v}</div>
              <div style={{ fontSize: 22, color: COLORS.cream, opacity: 0.7, letterSpacing: 2, textTransform: "uppercase" }}>{s.l}</div>
            </div>
          );
        })}
      </div>

      {/* No-signal icon */}
      <div style={{ position: "absolute", right: 160, top: 200, fontSize: 200, opacity: 0.15 }}>📵</div>
    </AbsoluteFill>
  );
};
