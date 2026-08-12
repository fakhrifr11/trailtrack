import { useState } from "react";
import { motion } from "framer-motion";
import { Link, useNavigate } from "react-router-dom";
import ContourBackground from "../components/ContourBackground.jsx";
import { registerUser } from "../api.js";
import { useAuth } from "../AuthContext.jsx";

export default function Register() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState(null);
  const [loading, setLoading] = useState(false);
  const { login } = useAuth();
  const navigate = useNavigate();

  async function handleSubmit(e) {
    e.preventDefault();
    setError(null);
    setLoading(true);
    try {
      const data = await registerUser(email, password);
      login(data.access_token, data.user);
      navigate("/");
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  }

  return (
    <div style={{ position: "relative", minHeight: "80vh", display: "flex", alignItems: "center", justifyContent: "center", padding: 24 }}>
      <ContourBackground />
      <motion.form
        onSubmit={handleSubmit}
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4 }}
        style={{
          position: "relative",
          zIndex: 1,
          width: 360,
          background: "var(--forest-800)",
          border: "1px solid rgba(132,169,140,0.15)",
          borderRadius: 20,
          padding: "36px 32px",
        }}
      >
        <h1 className="display-heading" style={{ fontSize: 28, color: "var(--paper)", marginTop: 0 }}>
          Create your account
        </h1>
        <p style={{ color: "var(--sage-400)", fontSize: 14, marginBottom: 24 }}>
          Start logging your hikes.
        </p>

        {error && (
          <div style={{ background: "rgba(201,85,61,0.15)", border: "1px solid #c9553d", color: "#e8b0a3", padding: "10px 14px", borderRadius: 10, marginBottom: 16, fontSize: 13 }}>
            {error}
          </div>
        )}

        <label style={fieldLabel}>Email</label>
        <input
          type="email"
          required
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          style={inputStyle}
        />

        <label style={fieldLabel}>Password</label>
        <input
          type="password"
          required
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          style={inputStyle}
        />

        <motion.button
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.98 }}
          type="submit"
          disabled={loading}
          style={{
            width: "100%",
            marginTop: 20,
            padding: "14px",
            borderRadius: 999,
            border: "none",
            background: "var(--amber)",
            color: "var(--forest-950)",
            fontWeight: 600,
            fontSize: 15,
            cursor: "pointer",
          }}
        >
          {loading ? "Creating account…" : "Create account"}
        </motion.button>

        <p style={{ textAlign: "center", marginTop: 20, fontSize: 14, color: "var(--sage-400)" }}>
          Already have an account? <Link to="/login" style={{ color: "var(--amber)" }}>Log in</Link>
        </p>
      </motion.form>
    </div>
  );
}

const fieldLabel = {
  display: "block",
  fontSize: 12,
  textTransform: "uppercase",
  letterSpacing: "0.05em",
  color: "var(--moss-500)",
  marginTop: 16,
  marginBottom: 6,
};

const inputStyle = {
  width: "100%",
  padding: "12px 14px",
  borderRadius: 10,
  border: "1px solid rgba(132,169,140,0.25)",
  background: "var(--forest-950)",
  color: "var(--paper)",
  fontSize: 14,
  fontFamily: "var(--font-body)",
};
