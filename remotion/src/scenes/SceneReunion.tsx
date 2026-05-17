import { AbsoluteFill, useCurrentFrame, interpolate, spring, useVideoConfig } from "remotion";
import { COLORS } from "../theme";

export const SceneReunion = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const inO = interpolate(frame, [0, 25], [0, 1], { extrapolateRight: "clamp" });
  const outO = interpolate(frame, [190, 210], [1, 0], { extrapolateRight: "clamp" });
  const checkSp = spring({ frame: frame - 20, fps, config: { damping: 10 } });
  const textO = interpolate(frame, [50, 80], [0, 1], { extrapolateRight: "clamp" });
  const timeO = interpolate(frame, [90, 120], [0, 1], { extrapolateRight: "clamp" });

  return (
    <AbsoluteFill style={{ opacity: inO * outO, alignItems: "center", justifyContent: "center" }}>
      {/* Big check */}
      <div
        style={{
          width: 220,
          height: 220,
          borderRadius: 999,
          background: `linear-gradient(135deg, ${COLORS.emeraldGlow}, ${COLORS.emerald})`,
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          fontSize: 130,
          transform: `scale(${checkSp})`,
          boxShadow: `0 0 ${60 + Math.sin(frame / 6) * 20}px ${COLORS.emeraldGlow}aa`,
        }}
      >
        ✓
      </div>
      <h2
        style={{
          fontSize: 110,
          fontWeight: 800,
          color: COLORS.cream,
          margin: "40px 0 0",
          opacity: textO,
          transform: `translateY(${(1 - textO) * 30}px)`,
        }}
      >
        Maryam <span style={{ color: COLORS.gold }}>retrouvée.</span>
      </h2>
      <p style={{ fontSize: 32, color: COLORS.goldLight, marginTop: 16, opacity: textO, letterSpacing: 4 }}>
        الحمد لله — Hamdoulillah
      </p>

      <div
        style={{
          marginTop: 60,
          display: "flex",
          gap: 80,
          opacity: timeO,
          transform: `translateY(${(1 - timeO) * 20}px)`,
        }}
      >
        <Stat v="4 min" l="Temps total" />
        <Stat v="14" l="Pèlerins mobilisés" />
        <Stat v="0 €" l="Coût" />
      </div>
    </AbsoluteFill>
  );
};

const Stat = ({ v, l }: { v: string; l: string }) => (
  <div style={{ textAlign: "center" }}>
    <div style={{ fontSize: 64, fontWeight: 800, color: COLORS.gold }}>{v}</div>
    <div style={{ fontSize: 20, color: COLORS.cream, opacity: 0.7, letterSpacing: 3, textTransform: "uppercase" }}>{l}</div>
  </div>
);
