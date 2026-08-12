import { motion } from "framer-motion";

// A field of hand-tuned topographic contour lines, echoing a hiking map.
// Rendered once behind content; each line breathes very slowly to feel alive
// without being distracting.
const LINES = [
  "M-50,120 C150,60 350,180 550,100 S850,20 1050,90",
  "M-50,220 C180,150 380,260 560,190 S860,120 1050,200",
  "M-50,320 C200,260 400,350 580,290 S870,230 1050,310",
  "M-50,420 C160,380 380,440 600,390 S880,340 1050,410",
  "M-50,520 C220,470 420,540 620,480 S890,440 1050,510",
];

export default function ContourBackground({ className = "" }) {
  return (
    <svg
      className={className}
      viewBox="0 0 1000 600"
      preserveAspectRatio="xMidYMid slice"
      style={{
        position: "absolute",
        inset: 0,
        width: "100%",
        height: "100%",
        zIndex: 0,
      }}
    >
      {LINES.map((d, i) => (
        <motion.path
          key={i}
          d={d}
          fill="none"
          stroke="var(--moss-500)"
          strokeOpacity={0.18 + i * 0.03}
          strokeWidth={1.2}
          initial={{ pathLength: 0, opacity: 0 }}
          animate={{ pathLength: 1, opacity: 1, y: [0, -6, 0] }}
          transition={{
            pathLength: { duration: 2.2, delay: i * 0.15, ease: "easeOut" },
            opacity: { duration: 1, delay: i * 0.15 },
            y: {
              duration: 8 + i,
              repeat: Infinity,
              ease: "easeInOut",
              delay: i * 0.3,
            },
          }}
        />
      ))}
    </svg>
  );
}
