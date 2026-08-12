import { motion } from "framer-motion";
import { Link } from "react-router-dom";

function formatDuration(sec) {
  const h = Math.floor(sec / 3600);
  const m = Math.floor((sec % 3600) / 60);
  return h > 0 ? `${h}h ${m}m` : `${m}m`;
}

export default function HikeCard({ hike, index }) {
  const date = new Date(hike.started_at).toLocaleDateString(undefined, {
    month: "short",
    day: "numeric",
    year: "numeric",
  });

  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4, delay: index * 0.05 }}
    >
      <Link to={`/hikes/${hike.id}`} style={{ textDecoration: "none" }}>
        <motion.div
          whileHover={{ y: -3, borderColor: "var(--amber)" }}
          style={{
            background: "var(--paper)",
            color: "var(--ink)",
            borderRadius: 16,
            padding: "20px 24px",
            border: "1px solid transparent",
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            cursor: "pointer",
          }}
        >
          <div>
            <div className="display-heading" style={{ fontSize: 19, fontWeight: 600 }}>
              {hike.name}
            </div>
            <div style={{ fontSize: 13, color: "var(--ink-soft)", marginTop: 2 }}>
              {date}
            </div>
          </div>
          <div style={{ display: "flex", gap: 28 }}>
            <div style={{ textAlign: "right" }}>
              <div className="mono-stat" style={{ fontSize: 18 }}>
                {hike.distance_km.toFixed(2)} km
              </div>
              <div style={{ fontSize: 12, color: "var(--ink-soft)" }}>distance</div>
            </div>
            <div style={{ textAlign: "right" }}>
              <div className="mono-stat" style={{ fontSize: 18 }}>
                {formatDuration(hike.duration_sec)}
              </div>
              <div style={{ fontSize: 12, color: "var(--ink-soft)" }}>time</div>
            </div>
            <div style={{ textAlign: "right" }}>
              <div className="mono-stat" style={{ fontSize: 18 }}>
                {hike.elevation_gain_m.toFixed(0)} m
              </div>
              <div style={{ fontSize: 12, color: "var(--ink-soft)" }}>gain</div>
            </div>
          </div>
        </motion.div>
      </Link>
    </motion.div>
  );
}
