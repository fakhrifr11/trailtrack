import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import HikeCard from "../components/HikeCard.jsx";
import { listHikes, getOverview } from "../api.js";

export default function History() {
  const [hikes, setHikes] = useState([]);
  const [overview, setOverview] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    Promise.all([listHikes(), getOverview()])
      .then(([h, o]) => {
        setHikes(h);
        setOverview(o);
      })
      .catch(() => setError("Could not reach the backend on port 8000."))
      .finally(() => setLoading(false));
  }, []);

  return (
    <div style={{ padding: "48px 32px 80px", maxWidth: 900, margin: "0 auto" }}>
      <motion.h1
        initial={{ opacity: 0, y: -10 }}
        animate={{ opacity: 1, y: 0 }}
        className="display-heading"
        style={{ fontSize: 38, color: "var(--paper)", marginBottom: 8 }}
      >
        Your trail history
      </motion.h1>
      <p style={{ color: "var(--sage-400)", marginBottom: 32 }}>
        Every hike you've logged, in order.
      </p>

      {error && <p style={{ color: "#e8b0a3" }}>{error}</p>}

      {overview && overview.total_hikes > 0 && (
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(3, 1fr)",
            gap: 16,
            marginBottom: 36,
          }}
        >
          {[
            ["Total hikes", overview.total_hikes, ""],
            ["Total distance", overview.total_distance_km.toFixed(1), "km"],
            ["Total elevation gain", overview.total_elevation_gain_m.toFixed(0), "m"],
          ].map(([label, value, unit]) => (
            <div
              key={label}
              style={{
                background: "var(--forest-800)",
                border: "1px solid rgba(132,169,140,0.15)",
                borderRadius: 16,
                padding: "18px 20px",
              }}
            >
              <div style={{ fontSize: 12, textTransform: "uppercase", color: "var(--moss-500)" }}>
                {label}
              </div>
              <div className="mono-stat" style={{ fontSize: 26, color: "var(--paper)" }}>
                {value} {unit}
              </div>
            </div>
          ))}
        </motion.div>
      )}

      {loading && <p style={{ color: "var(--sage-400)" }}>Loading…</p>}

      {!loading && hikes.length === 0 && !error && (
        <div
          style={{
            textAlign: "center",
            padding: "60px 20px",
            color: "var(--sage-400)",
            border: "1px dashed rgba(132,169,140,0.3)",
            borderRadius: 20,
          }}
        >
          No hikes yet — head to the Track tab and start your first one.
        </div>
      )}

      <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
        {hikes.map((hike, i) => (
          <HikeCard key={hike.id} hike={hike} index={i} />
        ))}
      </div>
    </div>
  );
}
