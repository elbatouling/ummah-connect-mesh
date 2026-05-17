import { AbsoluteFill, useCurrentFrame, interpolate, spring, useVideoConfig } from "remotion";
import { COLORS } from "../theme";

export const SceneResponse = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const inO = interpolate(frame, [0, 20], [0, 1], { extrapolateRight: "clamp" });
  const outO = interpolate(frame, [220, 240], [1, 0], { extrapolateRight: "clamp" });

  const notif = spring({ frame: frame - 10, fps, config: { damping: 12 } });

  return (
    <AbsoluteFill style={{ opacity: inO * outO, padding: 120, justifyContent: "center" }}>
      <div style={{ fontSize: 22, color: COLORS.emeraldGlow, letterSpacing: 6, marginBottom: 16 }}>● 14:34 — RÉPONSE</div>
      <h2 style={{ fontSize: 84, fontWeight: 800, color: COLORS.cream, margin: 0, lineHeight: 1.05, maxWidth: 1300 }}>
        À 180 m, Ahmed reçoit
        <br />
        <span style={{ color: COLORS.gold }}>la notification.</span>
      </h2>

      {/* Notification card */}
      <div
        style={{
          marginTop: 80,
          width: 900,
          background: "rgba(6,78,59,0.45)",
          border: `1px solid ${COLORS.gold}66`,
          borderRadius: 28,
          padding: 36,
          display: "flex",
          alignItems: "center",
          gap: 28,
          transform: `translateY(${(1 - notif) * 60}px) scale(${0.95 + notif * 0.05})`,
          opacity: notif,
          boxShadow: `0 30px 80px ${COLORS.emerald}88`,
          backdropFilter: "none",
        }}
      >
        <div style={{ fontSize: 70 }}>🚨</div>
        <div style={{ flex: 1 }}>
          <div style={{ fontSize: 18, color: COLORS.gold, letterSpacing: 3, textTransform: "uppercase" }}>Urgence à proximité · 2 sauts</div>
          <div style={{ fontSize: 36, color: COLORS.cream, fontWeight: 700, marginTop: 8 }}>
            Enfant perdue — Maryam, 6 ans
          </div>
          <div style={{ fontSize: 22, color: COLORS.cream, opacity: 0.7, marginTop: 6 }}>
            👗 Robe blanche · 📍 Bab Al Fath · 🕒 il y a 2 min
          </div>
        </div>
        <div
          style={{
            background: `linear-gradient(135deg, ${COLORS.emeraldGlow}, ${COLORS.emerald})`,
            color: "white",
            padding: "20px 36px",
            borderRadius: 999,
            fontSize: 22,
            fontWeight: 700,
          }}
        >
          ✓ J'aide
        </div>
      </div>

      {/* Responders growing */}
      <div style={{ marginTop: 50, display: "flex", alignItems: "center", gap: 20 }}>
        <div style={{ display: "flex" }}>
          {["👨", "🧕", "👨‍⚕️", "👳", "🧔", "👩"].map((e, i) => {
            const a = interpolate(frame, [100 + i * 12, 120 + i * 12], [0, 1], { extrapolateRight: "clamp" });
            return (
              <div
                key={i}
                style={{
                  width: 64,
                  height: 64,
                  borderRadius: 999,
                  background: COLORS.emerald,
                  border: `2px solid ${COLORS.gold}`,
                  marginLeft: i === 0 ? 0 : -18,
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  fontSize: 32,
                  opacity: a,
                  transform: `scale(${a})`,
                }}
              >
                {e}
              </div>
            );
          })}
        </div>
        <div style={{ fontSize: 26, color: COLORS.cream, opacity: 0.8 }}>
          <b style={{ color: COLORS.gold }}>{Math.min(14, Math.max(0, Math.floor((frame - 100) / 8)))} pèlerins</b> se mobilisent
        </div>
      </div>
    </AbsoluteFill>
  );
};
