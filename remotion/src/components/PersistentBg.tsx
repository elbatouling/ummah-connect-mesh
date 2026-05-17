import { AbsoluteFill, useCurrentFrame } from "remotion";
import { COLORS } from "../theme";

export const PersistentBg = () => {
  const frame = useCurrentFrame();
  return (
    <AbsoluteFill>
      <AbsoluteFill
        style={{
          background: `radial-gradient(circle at ${50 + Math.sin(frame / 80) * 12}% ${
            50 + Math.cos(frame / 95) * 10
          }%, ${COLORS.emerald}55, ${COLORS.bgDeep} 65%)`,
        }}
      />
      <AbsoluteFill style={{ opacity: 0.07 }}>
        <svg width="100%" height="100%">
          <defs>
            <pattern id="grid" width="60" height="60" patternUnits="userSpaceOnUse">
              <path d="M 60 0 L 0 0 0 60" fill="none" stroke={COLORS.gold} strokeWidth="0.5" />
            </pattern>
          </defs>
          <rect width="100%" height="100%" fill="url(#grid)" />
        </svg>
      </AbsoluteFill>
    </AbsoluteFill>
  );
};
