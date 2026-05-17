import { AbsoluteFill, useCurrentFrame, interpolate } from "remotion";
import { COLORS } from "../theme";

// Deterministic nodes
const NODES = Array.from({ length: 60 }).map((_, i) => {
  const seed = Math.sin(i * 9301 + 49297) * 233280;
  const r1 = seed - Math.floor(seed);
  const seed2 = Math.sin(i * 7919 + 13) * 23457;
  const r2 = seed2 - Math.floor(seed2);
  return {
    x: 200 + r1 * 1520,
    y: 150 + r2 * 780,
    delay: 30 + Math.sqrt((r1 - 0.5) ** 2 + (r2 - 0.5) ** 2) * 200 + i * 0.5,
  };
});

export const SceneBroadcast = () => {
  const frame = useCurrentFrame();
  const inO = interpolate(frame, [0, 20], [0, 1], { extrapolateRight: "clamp" });
  const outO = interpolate(frame, [280, 300], [1, 0], { extrapolateRight: "clamp" });

  // Origin point (Aicha)
  const ox = 320;
  const oy = 540;

  // Pulse waves
  const waves = [0, 60, 120, 180].map((d) => {
    const t = frame - d - 20;
    return {
      r: interpolate(t, [0, 120], [0, 1400], { extrapolateLeft: "clamp", extrapolateRight: "clamp" }),
      o: interpolate(t, [0, 60, 120], [0, 0.5, 0], { extrapolateLeft: "clamp", extrapolateRight: "clamp" }),
    };
  });

  return (
    <AbsoluteFill style={{ opacity: inO * outO }}>
      <div style={{ position: "absolute", top: 60, left: 120, zIndex: 5 }}>
        <div style={{ fontSize: 22, color: COLORS.goldLight, letterSpacing: 6 }}>● TRANSMISSION BLE MESH</div>
        <h2 style={{ fontSize: 72, fontWeight: 800, color: COLORS.cream, margin: "8px 0 0", maxWidth: 900, lineHeight: 1.05 }}>
          L'alerte se propage
          <br />
          <span style={{ color: COLORS.gold }}>de téléphone en téléphone.</span>
        </h2>
      </div>

      <svg width="1920" height="1080" style={{ position: "absolute", inset: 0 }}>
        {/* Pulse waves */}
        {waves.map((w, i) => (
          <circle key={i} cx={ox} cy={oy} r={w.r} fill="none" stroke={COLORS.danger} strokeWidth="2" opacity={w.o} />
        ))}

        {/* Connections + nodes */}
        {NODES.map((n, i) => {
          const reached = interpolate(frame, [n.delay, n.delay + 8], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
          const lineLen = Math.hypot(n.x - ox, n.y - oy);
          const dash = interpolate(frame, [n.delay - 8, n.delay + 4], [lineLen, 0], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
          const pulse = 1 + Math.sin((frame - n.delay) / 5) * 0.2 * (frame > n.delay + 8 ? 1 : 0);
          return (
            <g key={i}>
              <line
                x1={ox}
                y1={oy}
                x2={n.x}
                y2={n.y}
                stroke={COLORS.emeraldGlow}
                strokeWidth="1.2"
                strokeOpacity={reached * 0.4}
                strokeDasharray={lineLen}
                strokeDashoffset={dash}
              />
              <circle
                cx={n.x}
                cy={n.y}
                r={reached * 6 * pulse}
                fill={reached > 0.5 ? COLORS.gold : COLORS.muted}
                opacity={reached}
              />
              {reached > 0.8 && (
                <circle cx={n.x} cy={n.y} r={6 + ((frame - n.delay) % 30) / 1.5} fill="none" stroke={COLORS.gold} strokeOpacity={0.3} />
              )}
            </g>
          );
        })}

        {/* Origin */}
        <g>
          <circle cx={ox} cy={oy} r="22" fill={COLORS.danger} />
          <circle cx={ox} cy={oy} r="22" fill="none" stroke={COLORS.danger} strokeWidth="2">
            <animate attributeName="r" values="22;42;22" dur="1.5s" repeatCount="indefinite" />
            <animate attributeName="opacity" values="0.8;0;0.8" dur="1.5s" repeatCount="indefinite" />
          </circle>
        </g>
      </svg>

      {/* Counters */}
      <div style={{ position: "absolute", bottom: 80, right: 120, display: "flex", gap: 50 }}>
        <Stat label="Nœuds atteints" value={Math.min(60, Math.floor(frame / 4))} color={COLORS.gold} />
        <Stat label="Portée" value={`${Math.min(2400, Math.floor(frame * 9))} m`} color={COLORS.goldLight} />
        <Stat label="Latence" value="< 2 s" color={COLORS.emeraldGlow} />
      </div>
    </AbsoluteFill>
  );
};

const Stat = ({ label, value, color }: { label: string; value: string | number; color: string }) => (
  <div style={{ textAlign: "right" }}>
    <div style={{ fontSize: 60, fontWeight: 800, color }}>{value}</div>
    <div style={{ fontSize: 18, color: COLORS.cream, opacity: 0.6, letterSpacing: 3, textTransform: "uppercase" }}>{label}</div>
  </div>
);
