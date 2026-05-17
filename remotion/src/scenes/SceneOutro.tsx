import { AbsoluteFill, useCurrentFrame, interpolate, spring, useVideoConfig } from "remotion";
import { COLORS } from "../theme";

export const SceneOutro = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const logoSp = spring({ frame, fps, config: { damping: 14 } });
  const tagO = interpolate(frame, [30, 60], [0, 1], { extrapolateRight: "clamp" });
  const urlO = interpolate(frame, [60, 90], [0, 1], { extrapolateRight: "clamp" });

  return (
    <AbsoluteFill style={{ alignItems: "center", justifyContent: "center" }}>
      <div style={{ fontSize: 80, marginBottom: 20, transform: `scale(${logoSp})` }}>🕌</div>
      <h1
        style={{
          fontSize: 140,
          fontWeight: 800,
          letterSpacing: -3,
          background: `linear-gradient(135deg, ${COLORS.cream}, ${COLORS.gold})`,
          WebkitBackgroundClip: "text",
          color: "transparent",
          margin: 0,
          transform: `scale(${logoSp})`,
        }}
      >
        Ummah Mesh
      </h1>
      <p style={{ fontSize: 36, color: COLORS.goldLight, marginTop: 30, opacity: tagO, letterSpacing: 4, textAlign: "center", maxWidth: 1200 }}>
        Une Oumma connectée,
        <br />
        même sans Internet.
      </p>
      <div
        style={{
          marginTop: 60,
          padding: "16px 40px",
          border: `1px solid ${COLORS.gold}66`,
          borderRadius: 999,
          color: COLORS.cream,
          fontSize: 22,
          letterSpacing: 4,
          opacity: urlO,
        }}
      >
        ummah-connect-mesh.lovable.app
      </div>
    </AbsoluteFill>
  );
};
