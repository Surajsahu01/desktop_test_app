import React from "react";
import { motion } from "framer-motion";
import { useAuth } from "../contexts/AuthProvider";

export default function Sidebar() {
  const { logout } = useAuth();

  return (
    <motion.div
      initial={{ x: -200 }}
      animate={{ x: 0 }}
      className="bg-gray-900 text-white h-full w-64 p-6 flex flex-col gap-6"
    >
      <h1 className="text-xl font-bold">Dashboard</h1>

      <button
        onClick={logout}
        className="mt-auto bg-red-500 px-4 py-2 rounded"
      >
        Logout
      </button>
    </motion.div>
  );
}
