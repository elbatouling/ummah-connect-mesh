import { AbsoluteFill, useCurrentFrame, interpolate, spring, useVideoConfig } from "remotion";
import { COLORS } from "../theme";

export const SceneLost = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const inO = interpolate(frame, [0, 25], [0, 1], { extrapolateRight: "clamp" });
  const outO = interpolate(frame, [220, 240], [1, 0], { extrapolateRight: "clamp" });
  const phoneSp = spring({ frame: frame - 10, fps, config: { damping: 16 } });
  const shake = Math.sin(frame / 3) * (frame > 40 && frame < 90 ? 4 : 0);

  return (
    <AbsoluteFill style={{ opacity: inO * outO, alignItems: "center", justifyContent: "center", gap: 80, flexDirection: "row" }}>
      {/* Left: narration */}
      <div style={{ maxWidth: 700 }}>
        <div style={{ fontSize: 24, color: COLORS.danger, letterSpacing: 6, marginBottom: 16 }}>● 14:32 — BAB AL FATH</div>
        <h2 style={{ fontSize: 84, fontWeight: 800, color: COLORS.cream, lineHeight: 1.05, margin: 0 }}>
          Aïcha a perdu sa fille
          <br />
          <span style={{ color: COLORS.gold }}>Maryam, 6 ans.</span>
        </h2>
        <p style={{ fontSize: 28, color: COLORS.cream, opacity: 0.7, marginTop: 30, lineHeight: 1.5 }}>
          Pas de réseau. Pas d'appel possible.
          <br />
          Elle ouvre <b style={{ color: COLORS.goldLight }}>Ummah Mesh</b>.
        </p>
      </div>

      {/* Right: phone mockup */}
      <div
        style={{
          width: 380,
          height: 760,
          background: "#0a1814",
          borderRadius: 50,
          border: `3px solid ${COLORS.gold}66`,
          boxShadow: `0 30px 80px ${COLORS.emerald}88, 0 0 60px ${COLORS.gold}22`,
          padding: 24,
          transform: `scale(${phoneSp}) translateX(${shake}px)`,
          opacity: phoneSp,
        }}
      >
        <div style={{ background: COLORS.bgDeep, height: "100%", borderRadius: 32, padding: 24, display: "flex", flexDirection: "column" }}>
          <div style={{ display: "flex", justifyContent: "space-between", color: COLORS.cream, fontSize: 14, opacity: 0.6 }}>
            <span>14:32</span>
            <span>● MESH 22</span>
          </div>
          <div style={{ marginTop: 30, fontSize: 22, color: COLORS.goldLight }}>Déclarer une urgence</div>
          <div style={{ marginTop: 24, padding: 20, background: `${COLORS.danger}22`, border: `1px solid ${COLORS.danger}`, borderRadius: 18 }}>
            <div style={{ fontSize: 36 }}>👧</div>
            <div style={{ color: COLORS.cream, fontSize: 22, fontWeight: 700, marginTop: 10 }}>Enfant perdue</div>
            <div style={{ color: COLORS.cream, opacity: 0.7, fontSize: 16, marginTop: 6 }}>Maryam · 6 ans · robe blanche</div>
          </div>
          <div style={{ flex: 1 }} />
          <div
            style={{
              background: `linear-gradient(135deg, ${COLORS.danger}, #b91c1c)`,
              color: "white",
              padding: 22,
              borderRadius: 999,
              textAlign: "center",
              fontWeight: 700,
              fontSize: 22,
              boxShadow: frame > 120 ? `0 0 ${20 + Math.sin(frame / 4) * 15}px ${COLORS.danger}` : "none",
            }}
          >
            🚨 ENVOYER L'ALERTE
          </div>
        </div>
      </div>
    </AbsoluteFill>
  );
};
