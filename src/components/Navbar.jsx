import { NavLink, useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import { useAuth } from "../AuthContext.jsx";

export default function Navbar() {
  const { isAuthenticated, user, logout } = useAuth();
  const navigate = useNavigate();

  function handleLogout() {
    logout();
    navigate("/login");
  }

  return (
    <header
      style={{
        position: "sticky",
        top: 0,
        zIndex: 20,
        display: "flex",
        alignItems: "center",
        justifyContent: "space-between",
        padding: "18px 32px",
        background: "rgba(15,27,20,0.85)",
        backdropFilter: "blur(8px)",
        borderBottom: "1px solid rgba(132,169,140,0.15)",
      }}
    >
      <div
        className="display-heading"
        style={{ fontSize: 22, color: "var(--sage-200)", fontWeight: 600 }}
      >
        Trail<span style={{ color: "var(--amber)" }}>Track</span>
      </div>

      <div style={{ display: "flex", alignItems: "center", gap: 28 }}>
        {isAuthenticated && (
          <nav style={{ display: "flex", gap: 28 }}>
            {[
              { to: "/", label: "Track" },
              { to: "/history", label: "History" },
            ].map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                style={({ isActive }) => ({
                  position: "relative",
                  fontSize: 14,
                  letterSpacing: "0.04em",
                  textTransform: "uppercase",
                  textDecoration: "none",
                  color: isActive ? "var(--amber)" : "var(--sage-400)",
                  paddingBottom: 4,
                })}
              >
                {({ isActive }) => (
                  <>
                    {item.label}
                    {isActive && (
                      <motion.div
                        layoutId="nav-underline"
                        style={{
                          position: "absolute",
                          left: 0,
                          right: 0,
                          bottom: -2,
                          height: 2,
                          background: "var(--amber)",
                          borderRadius: 2,
                        }}
                      />
                    )}
                  </>
                )}
              </NavLink>
            ))}
          </nav>
        )}

        {isAuthenticated && (
          <div style={{ display: "flex", alignItems: "center", gap: 14 }}>
            <span style={{ fontSize: 13, color: "var(--sage-400)" }}>{user?.email}</span>
            <motion.button
              whileHover={{ scale: 1.04 }}
              whileTap={{ scale: 0.96 }}
              onClick={handleLogout}
              style={{
                background: "transparent",
                border: "1px solid rgba(132,169,140,0.3)",
                color: "var(--sage-200)",
                borderRadius: 999,
                padding: "6px 16px",
                fontSize: 13,
                cursor: "pointer",
              }}
            >
              Log out
            </motion.button>
          </div>
        )}
      </div>
    </header>
  );
}
