import { useEffect, useRef, useState } from "react";
import { motion } from "framer-motion";
import { useNavigate } from "react-router-dom";
import TrackingMap from "../components/TrackingMap.jsx";
import StatsReadout from "../components/StatsReadout.jsx";
import Controls from "../components/Controls.jsx";
import ContourBackground from "../components/ContourBackground.jsx";
import { haversineKm } from "../utils.js";
import { createHike } from "../api.js";

export default function Track() {
  const [status, setStatus] = useState("idle"); // idle | tracking | paused
  const [points, setPoints] = useState([]);
  const [distanceKm, setDistanceKm] = useState(0);
  const [elevationGain, setElevationGain] = useState(0);
  const [elevationLoss, setElevationLoss] = useState(0);
  const [maxAltitude, setMaxAltitude] = useState(0);
  const [durationSec, setDurationSec] = useState(0);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState(null);

  const watchIdRef = useRef(null);
  const timerRef = useRef(null);
  const startedAtRef = useRef(null);
  const pausedAccumRef = useRef(0); // seconds accumulated before current run
  const runStartRef = useRef(null);
  const navigate = useNavigate();

  useEffect(() => {
    return () => {
      if (watchIdRef.current !== null) navigator.geolocation.clearWatch(watchIdRef.current);
      if (timerRef.current) clearInterval(timerRef.current);
    };
  }, []);

  function handlePosition(pos) {
    const next = {
      lat: pos.coords.latitude,
      lng: pos.coords.longitude,
      elevation: pos.coords.altitude ?? null,
      timestamp: pos.timestamp,
    };

    setPoints((prev) => {
      if (prev.length > 0) {
        const last = prev[prev.length - 1];
        const segKm = haversineKm(last, next);
        // Ignore GPS jitter under ~1.5m
        if (segKm * 1000 > 1.5) {
          setDistanceKm((d) => d + segKm);
          if (last.elevation != null && next.elevation != null) {
            const diff = next.elevation - last.elevation;
            if (diff > 0) setElevationGain((g) => g + diff);
            else setElevationLoss((l) => l - diff);
          }
          if (next.elevation != null) {
            setMaxAltitude((m) => Math.max(m, next.elevation));
          }
          return [...prev, next];
        }
        return prev;
      }
      if (next.elevation != null) setMaxAltitude(next.elevation);
      return [next];
    });
  }

  function startWatch() {
    if (!("geolocation" in navigator)) {
      setError("Your browser does not support geolocation.");
      return;
    }
    watchIdRef.current = navigator.geolocation.watchPosition(
      handlePosition,
      (err) => setError(err.message),
      { enableHighAccuracy: true, maximumAge: 1000, timeout: 15000 }
    );
  }

  function startTimer() {
    runStartRef.current = Date.now();
    timerRef.current = setInterval(() => {
      const elapsed = (Date.now() - runStartRef.current) / 1000;
      setDurationSec(pausedAccumRef.current + elapsed);
    }, 1000);
  }

  function handleStart() {
    setError(null);
    startedAtRef.current = new Date().toISOString();
    setPoints([]);
    setDistanceKm(0);
    setElevationGain(0);
    setElevationLoss(0);
    setMaxAltitude(0);
    setDurationSec(0);
    pausedAccumRef.current = 0;
    setStatus("tracking");
    startWatch();
    startTimer();
  }

  function handlePause() {
    setStatus("paused");
    if (watchIdRef.current !== null) navigator.geolocation.clearWatch(watchIdRef.current);
    if (timerRef.current) clearInterval(timerRef.current);
    pausedAccumRef.current = durationSec;
  }

  function handleResume() {
    setStatus("tracking");
    startWatch();
    startTimer();
  }

  async function handleStop() {
    if (watchIdRef.current !== null) navigator.geolocation.clearWatch(watchIdRef.current);
    if (timerRef.current) clearInterval(timerRef.current);
    setStatus("idle");

    if (points.length < 2) {
      setError("Not enough GPS points recorded to save this hike.");
      return;
    }

    setSaving(true);
    try {
      const payload = {
        name: `Hike — ${new Date().toLocaleDateString()}`,
        started_at: startedAtRef.current,
        ended_at: new Date().toISOString(),
        distance_km: distanceKm,
        duration_sec: Math.round(durationSec),
        elevation_gain_m: elevationGain,
        elevation_loss_m: elevationLoss,
        avg_pace_min_km: distanceKm > 0 ? durationSec / 60 / distanceKm : 0,
        max_altitude_m: maxAltitude,
        track: points,
      };
      await createHike(payload);
      navigate("/history");
    } catch (e) {
      setError("Could not save hike — is the backend running on port 8000?");
    } finally {
      setSaving(false);
    }
  }

  const paceMinKm = distanceKm > 0 ? durationSec / 60 / distanceKm : 0;

  return (
    <div style={{ position: "relative", padding: "48px 32px 80px", overflow: "hidden" }}>
      <ContourBackground />
      <div style={{ position: "relative", zIndex: 1, maxWidth: 900, margin: "0 auto" }}>
        <motion.div
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          style={{ textAlign: "center", marginBottom: 36 }}
        >
          <h1 className="display-heading" style={{ fontSize: 42, margin: 0, color: "var(--paper)" }}>
            {status === "idle" ? "Ready for the trail" : status === "paused" ? "Hike paused" : "On the trail"}
          </h1>
          <p style={{ color: "var(--sage-400)", marginTop: 8 }}>
            Live GPS tracking, recorded straight to your hike history.
          </p>
        </motion.div>

        {error && (
          <div
            style={{
              background: "rgba(201,85,61,0.15)",
              border: "1px solid #c9553d",
              color: "#e8b0a3",
              padding: "12px 18px",
              borderRadius: 12,
              marginBottom: 24,
              fontSize: 14,
            }}
          >
            {error}
          </div>
        )}

        <motion.div
          initial={{ opacity: 0, scale: 0.98 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.5, delay: 0.1 }}
          style={{ marginBottom: 24 }}
        >
          <TrackingMap points={points} />
        </motion.div>

        <div style={{ marginBottom: 28 }}>
          <StatsReadout
            distanceKm={distanceKm}
            durationSec={durationSec}
            elevationGain={elevationGain}
            paceMinKm={paceMinKm}
          />
        </div>

        <Controls
          status={status}
          onStart={handleStart}
          onPause={handlePause}
          onResume={handleResume}
          onStop={handleStop}
        />

        {saving && (
          <p style={{ textAlign: "center", color: "var(--sage-400)", marginTop: 16 }}>
            Saving hike…
          </p>
        )}
      </div>
    </div>
  );
}
