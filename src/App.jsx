import { Routes, Route, useLocation, Navigate } from "react-router-dom";
import { AnimatePresence, motion } from "framer-motion";
import Navbar from "./components/Navbar.jsx";
import Track from "./pages/Track.jsx";
import History from "./pages/History.jsx";
import HikeDetail from "./pages/HikeDetail.jsx";
import Login from "./pages/Login.jsx";
import Register from "./pages/Register.jsx";
import { useAuth } from "./AuthContext.jsx";

function PageWrap({ children }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 8 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -8 }}
      transition={{ duration: 0.25 }}
    >
      {children}
    </motion.div>
  );
}

function RequireAuth({ children }) {
  const { isAuthenticated } = useAuth();
  if (!isAuthenticated) return <Navigate to="/login" replace />;
  return children;
}

export default function App() {
  const location = useLocation();
  const { isAuthenticated } = useAuth();

  return (
    <div className="app-shell">
      <Navbar />
      <main className="app-main">
        <AnimatePresence mode="wait">
          <Routes location={location} key={location.pathname}>
            <Route
              path="/login"
              element={isAuthenticated ? <Navigate to="/" replace /> : <PageWrap><Login /></PageWrap>}
            />
            <Route
              path="/register"
              element={isAuthenticated ? <Navigate to="/" replace /> : <PageWrap><Register /></PageWrap>}
            />
            <Route path="/" element={<RequireAuth><PageWrap><Track /></PageWrap></RequireAuth>} />
            <Route path="/history" element={<RequireAuth><PageWrap><History /></PageWrap></RequireAuth>} />
            <Route path="/hikes/:id" element={<RequireAuth><PageWrap><HikeDetail /></PageWrap></RequireAuth>} />
          </Routes>
        </AnimatePresence>
      </main>
    </div>
  );
}
