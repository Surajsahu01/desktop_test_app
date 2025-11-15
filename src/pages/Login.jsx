import React, { useState } from "react";
import { useAuth } from "../contexts/AuthProvider";
import { motion } from "framer-motion";
import { Link, useNavigate } from "react-router-dom";

export default function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const { login } = useAuth();
  const navigate = useNavigate();

  async function submit(e) {
    e.preventDefault();
    const r = await login({ email, password });
    if (r.success) navigate("/");
  }

  return (
    <div className="h-screen flex items-center justify-center bg-gray-100">
      <motion.div
        initial={{ opacity: 0, y: 40 }}
        animate={{ opacity: 1, y: 0 }}
        className="bg-white p-10 rounded-xl shadow-xl w-96"
      >
        <h1 className="text-2xl font-bold mb-6">Login</h1>

        <form onSubmit={submit} className="flex flex-col gap-4">
          <input
            className="border p-2"
            placeholder="Email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
          />

          <input
            className="border p-2"
            type="password"
            placeholder="Password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
          />

          <button className="bg-blue-600 text-white py-2 rounded">
            Login
          </button>
        </form>

        <p className="text-center mt-4">
          No account? <Link to="/signup" className="text-blue-600">Signup</Link>
        </p>
      </motion.div>
    </div>
  );
}
