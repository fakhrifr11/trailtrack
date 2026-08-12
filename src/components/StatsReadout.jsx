import { motion, AnimatePresence } from "framer-motion";

function formatDuration(sec) {
  const h = Math.floor(sec / 3600);
  const m = Math.floor((sec % 3600) / 60);
  const s = Math.floor(sec % 60);
  return [h, m, s].map((v) => String(v).padStart(2, "0")).join(":");
}

function Stat({ label, value, unit }) {
  return (
    <div style={{ display: "flex", flexDirection: "column", gap: 4 }}>
      <span
        style={{
          fontSize: 12,
          textTransform: "uppercase",
          letterSpacing: "0.08em",
          color: "var(--moss-500)",
        }}
      >
        {label}
      </span>
      <div style={{ display: "flex", alignItems: "baseline", gap: 6 }}>
        <AnimatePresence mode="popLayout">
          <motion.span
            key={value}
            initial={{ y: 8, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            exit={{ y: -8, opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="mono-stat"
            style={{ fontSize: 36, color: "var(--paper)", fontWeight: 500 }}
          >
            {value}
          </motion.span>
        </AnimatePresence>
        {unit && (
          <span style={{ fontSize: 14, color: "var(--sage-400)" }}>{unit}</span>
        )}
      </div>
    </div>
  );
}

export default function StatsReadout({ distanceKm, durationSec, elevationGain, paceMinKm }) {
  return (
    <div
      style={{
        display: "grid",
        gridTemplateColumns: "repeat(4, 1fr)",
        gap: 24,
        padding: "24px 28px",
        background: "var(--forest-800)",
        borderRadius: 20,
        border: "1px solid rgba(132,169,140,0.15)",
      }}
    >
      <Stat label="Distance" value={distanceKm.toFixed(2)} unit="km" />
      <Stat label="Time" value={formatDuration(durationSec)} />
      <Stat label="Elevation gain" value={elevationGain.toFixed(0)} unit="m" />
      <Stat
        label="Pace"
        value={paceMinKm > 0 && isFinite(paceMinKm) ? paceMinKm.toFixed(1) : "—"}
        unit="min/km"
      />
    </div>
  );
}
