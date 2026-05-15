import { motion } from "framer-motion";
import { useMemo } from "react";

interface Props {
  density?: number;
  className?: string;
}

// Reusable subtle background mesh visualization
export function MeshBackground({ density = 22, className = "" }: Props) {
  const nodes = useMemo(() => {
    return Array.from({ length: density }).map((_, i) => {
      const s = Math.sin(i * 9301 + 49297) * 233280;
      const r1 = s - Math.floor(s);
      const s2 = Math.sin(i * 7919 + 11003) * 233280;
      const r2 = s2 - Math.floor(s2);
      return { id: i, x: r1 * 100, y: r2 * 100, delay: r1 * 3 };
    });
  }, [density]);

  const lines = useMemo(() => {
    const ls: { a: number; b: number }[] = [];
    nodes.forEach((n, i) => {
      nodes.slice(i + 1).forEach((m, j) => {
        const dx = n.x - m.x;
        const dy = n.y - m.y;
        if (Math.sqrt(dx * dx + dy * dy) < 22) ls.push({ a: i, b: i + 1 + j });
      });
    });
    return ls;
  }, [nodes]);

  return (
    <svg
      className={`pointer-events-none absolute inset-0 h-full w-full ${className}`}
      viewBox="0 0 100 100"
      preserveAspectRatio="none"
    >
      {lines.map((l, i) => {
        const a = nodes[l.a];
        const b = nodes[l.b];
        return (
          <line
            key={i}
            x1={a.x} y1={a.y} x2={b.x} y2={b.y}
            stroke="oklch(0.6 0.16 160)"
            strokeOpacity="0.18"
            strokeWidth="0.12"
          />
        );
      })}
      {nodes.map((n) => (
        <g key={n.id}>
          <motion.circle
            cx={n.x} cy={n.y} r="0.6"
            fill="oklch(0.78 0.13 85)"
            animate={{ opacity: [0.3, 1, 0.3], r: [0.5, 0.9, 0.5] }}
            transition={{ duration: 3, delay: n.delay, repeat: Infinity, ease: "easeInOut" }}
          />
        </g>
      ))}
    </svg>
  );
}
