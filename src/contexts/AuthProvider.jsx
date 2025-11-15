import React, { createContext, useContext, useEffect, useState } from "react";
import axios from "../api/axios";
import { jwtDecode } from "jwt-decode";

const AuthContext = createContext();

export function useAuth() {
  return useContext(AuthContext);
}

export default function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [loadingAuth, setLoadingAuth] = useState(true);

  const store =
    window.electronStore ?? {
      get: async () => null,
      set: async () => {},
      delete: async () => {},
    };

  // Load auth on startup
  useEffect(() => {
    async function load() {
      const token = await store.get("authToken");
      if (token) {
        try {
          const decoded = jwtDecode(token);
          setUser(decoded.user);
          scheduleRefresh(token);
        } catch (e) {}
      }
      setLoadingAuth(false);
    }
    load();
  }, []);

  async function login(payload) {
    const res = await axios.post("/login", payload);
    if (res.data.success) {
      await store.set("authToken", res.data.token);
      await store.set("refreshToken", res.data.refreshToken);
      setUser(res.data.user);
      scheduleRefresh(res.data.token);
    }
    return res.data;
  }

  async function signup(payload) {
    const res = await axios.post("/signup", payload);
    return res.data;
  }

  async function logout() {
    await store.delete("authToken");
    await store.delete("refreshToken");
    setUser(null);
  }

  function scheduleRefresh(token) {
    const decoded = jwtDecode(token);
    const exp = decoded.exp * 1000;
    const now = Date.now();
    const delay = exp - now - 60000;

    if (window._rt) clearTimeout(window._rt);

    window._rt = setTimeout(async () => {
      const rt = await store.get("refreshToken");
      const r = await axios.post("/refresh", { refreshToken: rt });
      await store.set("authToken", r.data.token);
      scheduleRefresh(r.data.token);
    }, Math.max(delay, 5000));
  }

  return (
    <AuthContext.Provider value={{ user, login, signup, logout, loadingAuth }}>
      {children}
    </AuthContext.Provider>
  );
}
