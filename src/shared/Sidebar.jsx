// shared/Sidebar.jsx
import React, { useState, useEffect } from "react";
import { NavLink, useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import { useAuth } from "../contexts/AuthProvider";

export default function Sidebar() {
  const { logout } = useAuth();
  const navigate = useNavigate();
  const [dark, setDark] = useState(false);

  useEffect(() => {
    (async () => {
      const v = await window.electronStore.get("theme");
      setDark(v === "dark");
      document.documentElement.classList.toggle("dark", v === "dark");
    })();
  }, []);

  async function toggleTheme() {
    const next = !dark;
    setDark(next);
    document.documentElement.classList.toggle("dark", next);
    await window.electronStore.set("theme", next ? "dark" : "light");
  }

  async function handleLogout() {
    await logout();
    navigate("/login", { replace: true });
  }

  return (
    <aside className="w-64 bg-white dark:bg-gray-900 border-r dark:border-gray-700 min-h-screen p-4">
      <div className="mb-6">
        <h2 className="text-xl font-semibold text-gray-800 dark:text-gray-100">My App</h2>
      </div>

      <nav className="flex flex-col gap-2">
        <NavLink to="/" className={({isActive}) => `px-3 py-2 rounded ${isActive ? 'bg-blue-100 dark:bg-blue-900' : 'hover:bg-gray-100 dark:hover:bg-gray-800'}`}>
          Dashboard
        </NavLink>
        {/* add more links */}
      </nav>

      <div className="mt-auto pt-6">
        <button onClick={toggleTheme} className="w-full mb-3 py-2 rounded border dark:border-gray-700">
          {dark ? "Switch to Light" : "Switch to Dark"}
        </button>
        <button onClick={handleLogout} className="w-full py-2 rounded bg-red-600 text-white hover:bg-red-700">
          Logout
        </button>
      </div>
    </aside>
  );
}
