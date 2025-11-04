"use client";
import { useState, useEffect } from "react";
import { fetchAdminStatus, registerAdmin } from "@/lib/api";
import { useRouter } from "next/navigation";

export default function RegisterPage() {
  const [form, setForm] = useState({
    name: "",
    email: "",
    password: "",
    password_confirmation: ""
  });
  const [error, setError] = useState("");
  const router = useRouter();

  useEffect(() => {
    async function checkAdmin() {
      try {
        const exists = await fetchAdminStatus();
        if (exists) {
          router.push("/login");
        }
      } catch (err) {
        console.error("Error checking admin:", err);
      }
    }
    checkAdmin();
  }, [router]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const data = await registerAdmin(form);
      localStorage.setItem("token", data.token);
      router.push("/login");
    } catch (err) {
      setError(err.message);
    }
  };

  return (
    <div className="flex justify-center items-center min-h-screen bg-gray-50">
      <form onSubmit={handleSubmit} className="bg-white shadow p-6 rounded w-80 space-y-3">
        <h1 className="text-xl font-bold text-center">Admin Registration</h1>
        {error && <p className="text-red-500 text-sm">{error}</p>}

        <input
          type="text"
          placeholder="Name"
          value={form.name}
          onChange={(e) => setForm({ ...form, name: e.target.value })}
          className="border p-2 w-full rounded"
          required
        />

        <input
          type="email"
          placeholder="Email"
          value={form.email}
          onChange={(e) => setForm({ ...form, email: e.target.value })}
          className="border p-2 w-full rounded"
          required
        />

        <input
          type="password"
          placeholder="Password"
          value={form.password}
          onChange={(e) => setForm({ ...form, password: e.target.value })}
          className="border p-2 w-full rounded"
          required
        />

        <p className="text-xs text-gray-500 -mt-2 mb-2">
          Password must be at least 8 characters long, contain 1 number, 1 uppercase letter, and 1 special character.
        </p>

        <input
          type="password"
          placeholder="Confirm Password"
          value={form.password_confirmation}
          onChange={(e) => setForm({ ...form, password_confirmation: e.target.value })}
          className="border p-2 w-full rounded"
          required
        />

        <button className="bg-blue-600 text-white p-2 w-full rounded">Register</button>
      </form>
    </div>
  );
}
