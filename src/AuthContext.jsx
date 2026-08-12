import { createContext, useContext, useEffect, useState } from "react";

const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const [token, setToken] = useState(() => localStorage.getItem("trailtrack_token"));
  const [user, setUser] = useState(() => {
    const raw = localStorage.getItem("trailtrack_user");
    return raw ? JSON.parse(raw) : null;
  });

  useEffect(() => {
    if (token) localStorage.setItem("trailtrack_token", token);
    else localStorage.removeItem("trailtrack_token");
  }, [token]);

  useEffect(() => {
    if (user) localStorage.setItem("trailtrack_user", JSON.stringify(user));
    else localStorage.removeItem("trailtrack_user");
  }, [user]);

  function login(newToken, newUser) {
    setToken(newToken);
    setUser(newUser);
  }

  function logout() {
    setToken(null);
    setUser(null);
  }

  return (
    <AuthContext.Provider value={{ token, user, login, logout, isAuthenticated: !!token }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  return useContext(AuthContext);
}
