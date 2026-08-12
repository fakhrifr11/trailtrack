import { useEffect, useState } from "react";
import { useParams, Link, useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import TrackingMap from "../components/TrackingMap.jsx";
import StatsReadout from "../components/StatsReadout.jsx";
import { getHike, deleteHike } from "../api.js";

export default function HikeDetail() {
  const { id } = useParams();
  const [hike, setHike] = useState(null);
  const [error, setError] = useState(null);
  const navigate = useNavigate();

  useEffect(() => {
    getHike(id)
      .then(setHike)
      .catch(() => setError("Could not load this hike."));
  }, [id]);

  async function handleDelete() {
    if (!confirm("Delete this hike? This cannot be undone.")) return;
    await deleteHike(id);
    navigate("/history");
  }

  if (error) return <p style={{ padding: 48, color: "#e8b0a3" }}>{error}</p>;
  if (!hike) return <p style={{ padding: 48, color: "var(--sage-400)" }}>Loading…</p>;

  const paceMinKm = hike.avg_pace_min_km;

  return (
    <div style={{ padding: "48px 32px 80px", maxWidth: 900, margin: "0 auto" }}>
      <Link to="/history" style={{ color: "var(--sage-400)", fontSize: 14, textDecoration: "none" }}>
        ← Back to history
      </Link>

      <motion.h1
        initial={{ opacity: 0, y: -10 }}
        animate={{ opacity: 1, y: 0 }}
        className="display-heading"
        style={{ fontSize: 38, color: "var(--paper)", margin: "12px 0 4px" }}
      >
        {hike.name}
      </motion.h1>
      <p style={{ color: "var(--sage-400)", marginBottom: 28 }}>
        {new Date(hike.started_at).toLocaleString()}
      </p>

      <div style={{ marginBottom: 24 }}>
        <TrackingMap points={hike.track} height={440} />
      </div>

      <div style={{ marginBottom: 24 }}>
        <StatsReadout
          distanceKm={hike.distance_km}
          durationSec={hike.duration_sec}
          elevationGain={hike.elevation_gain_m}
          paceMinKm={paceMinKm}
        />
      </div>

      <button
        onClick={handleDelete}
        style={{
          background: "transparent",
          border: "1px solid #c9553d",
          color: "#e8b0a3",
          padding: "10px 20px",
          borderRadius: 999,
          cursor: "pointer",
          fontSize: 14,
        }}
      >
        Delete hike
      </button>
    </div>
  );
}
