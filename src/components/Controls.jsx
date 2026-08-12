import { motion } from "framer-motion";

const baseBtn = {
  border: "none",
  borderRadius: 999,
  padding: "16px 32px",
  fontSize: 15,
  fontWeight: 600,
  letterSpacing: "0.02em",
  cursor: "pointer",
  fontFamily: "var(--font-body)",
};

export default function Controls({ status, onStart, onPause, onResume, onStop }) {
  return (
    <div style={{ display: "flex", gap: 16, justifyContent: "center" }}>
      {status === "idle" && (
        <motion.button
          whileHover={{ scale: 1.04 }}
          whileTap={{ scale: 0.96 }}
          onClick={onStart}
          style={{ ...baseBtn, background: "var(--amber)", color: "var(--forest-950)" }}
        >
          Start hike
        </motion.button>
      )}

      {status === "tracking" && (
        <>
          <motion.button
            whileHover={{ scale: 1.04 }}
            whileTap={{ scale: 0.96 }}
            onClick={onPause}
            style={{
              ...baseBtn,
              background: "transparent",
              color: "var(--sage-200)",
              border: "1px solid var(--sage-400)",
            }}
          >
            Pause
          </motion.button>
          <motion.button
            whileHover={{ scale: 1.04 }}
            whileTap={{ scale: 0.96 }}
            onClick={onStop}
            style={{ ...baseBtn, background: "#c9553d", color: "var(--paper)" }}
          >
            Finish hike
          </motion.button>
        </>
      )}

      {status === "paused" && (
        <>
          <motion.button
            whileHover={{ scale: 1.04 }}
            whileTap={{ scale: 0.96 }}
            onClick={onResume}
            style={{ ...baseBtn, background: "var(--amber)", color: "var(--forest-950)" }}
          >
            Resume
          </motion.button>
          <motion.button
            whileHover={{ scale: 1.04 }}
            whileTap={{ scale: 0.96 }}
            onClick={onStop}
            style={{ ...baseBtn, background: "#c9553d", color: "var(--paper)" }}
          >
            Finish hike
          </motion.button>
        </>
      )}
    </div>
  );
}
