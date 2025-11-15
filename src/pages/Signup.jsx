import React, { useState } from "react";
import { useAuth } from "../contexts/AuthProvider";
import { Link, useNavigate } from "react-router-dom";

export default function Signup() {
  const { signup } = useAuth();
  const navigate = useNavigate();

  const [form, setForm] = useState({ name: "", email: "", password: "" });

  function onChange(e) {
    setForm({ ...form, [e.target.name]: e.target.value });
  }

  async function submit(e) {
    e.preventDefault();
    const r = await signup(form);
    if (r.success) navigate("/login");
  }

  return (
    <div className="h-screen flex items-center justify-center bg-gray-100">
      <div className="bg-white p-10 rounded-xl shadow-xl w-96">
        <h1 className="text-2xl font-bold mb-6">Signup</h1>

        <form onSubmit={submit} className="flex flex-col gap-4">
          <input className="border p-2" name="name" placeholder="Name" onChange={onChange} />
          <input className="border p-2" name="email" placeholder="Email" onChange={onChange} />
          <input className="border p-2" type="password" name="password" placeholder="Password" onChange={onChange} />

          <button className="bg-blue-600 text-white py-2 rounded">Signup</button>
        </form>

        <p className="text-center mt-4">
          Already registered? <Link to="/login" className="text-blue-600">Login</Link>
        </p>
      </div>
    </div>
  );
}
