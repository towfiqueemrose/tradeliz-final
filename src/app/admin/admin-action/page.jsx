"use client";

import { useState, useEffect } from "react";
import { fetchAdmins, deleteAdmin, createAdmin } from "@/lib/api";

export default function AdminPage() {
  const [admins, setAdmins] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [showModal, setShowModal] = useState(false);
  const [form, setForm] = useState({
    name: "",
    email: "",
    password: "",
    password_confirmation: "",
  });
  const [formError, setFormError] = useState("");
  const [formSuccess, setFormSuccess] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [token, setToken] = useState(null);

  // Load token safely only in client
  useEffect(() => {
    if (typeof window !== "undefined") {
      const storedToken = localStorage.getItem("admin_token");
      setToken(storedToken || null);
    }
  }, []);

  // Load admins
  const loadAdmins = async () => {
    if (!token) {
      setError("No token found. Please login.");
      setLoading(false);
      return;
    }
    try {
      const data = await fetchAdmins(token);
      setAdmins(data); 
    } catch (err) {
      setError(err.message || "Failed to load admins");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (token) loadAdmins();
  }, [token]);

  // Delete admin
  const handleDelete = async (id) => {
    if (!token) {
      alert("No token found. Please login.");
      return;
    }
    if (!confirm("Are you sure to delete this admin?")) return;
    try {
      await deleteAdmin(id, token);
      setAdmins(admins.filter((a) => a.id !== id));
    } catch (err) {
      alert(err.message || "Failed to delete admin");
    }
  };

  // Logout admin
  const handleLogout = () => {
    if (typeof window !== "undefined") {
      localStorage.removeItem("admin_token");
      document.cookie = "admin_token=; path=/; max-age=0";
      window.location.href = "/login";
    }
  };

  // Password validation
  const validatePassword = (password) => {
    const regex =
      /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&])[A-Za-z\d@$!%*?&]{8,}$/;
    return regex.test(password);
  };

  // Create admin
  const handleCreate = async (e) => {
    e.preventDefault();
    setFormError("");
    setFormSuccess("");

    if (!validatePassword(form.password)) {
      setFormError(
        "Password must be at least 8 characters with 1 uppercase, 1 lowercase, 1 number, 1 special character"
      );
      return;
    }

    if (form.password !== form.password_confirmation) {
      setFormError("Password and Confirm Password do not match");
      return;
    }

    if (!token) {
      setFormError("No token found. Please login.");
      return;
    }

    try {
      const data = await createAdmin(
        {
          name: form.name,
          email: form.email,
          password: form.password,
          password_confirmation: form.password_confirmation,
        },
        token
      );

      // ✅ Laravel response অনুযায়ী access
      setAdmins([...admins, data.data.admin]); 
      setFormSuccess("Admin created successfully!");
      setForm({
        name: "",
        email: "",
        password: "",
        password_confirmation: "",
      });
      setShowModal(false);
    } catch (err) {
      setFormError(err.message || "Failed to create admin");
    }
  };

  return (
    <div className="p-8 min-h-screen">
      <div className="flex justify-between mb-4">
        <h1 className="text-2xl font-bold">Admin Management</h1>
        <div>
          <button
            onClick={() => setShowModal(true)}
            className="bg-green-600 text-white px-4 py-2 rounded mr-2"
          >
            Create Admin
          </button>
          <button
            onClick={handleLogout}
            className="bg-red-600 text-white px-4 py-2 rounded"
          >
            Logout
          </button>
        </div>
      </div>

      {loading && <p>Loading...</p>}
      {error && <p className="text-red-600">{error}</p>}

      {!loading && !error && admins.length === 0 && (
        <p className="text-gray-600">No admins found.</p>
      )}

      {admins.length > 0 && (
        <table className="w-full border">
          <thead>
            <tr className="bg-gray-200">
              <th className="border p-2">ID</th>
              <th className="border p-2">Name</th>
              <th className="border p-2">Email</th>
              <th className="border p-2">Created At</th>
              <th className="border p-2">Actions</th>
            </tr>
          </thead>
          <tbody>
            {admins.map((a) => (
              <tr key={a.id}>
                <td className="border p-2">{a.id}</td>
                <td className="border p-2">{a.name}</td>
                <td className="border p-2">{a.email}</td>
                <td className="border p-2">
                  {new Date(a.created_at).toLocaleString()}
                </td>
                <td className="border p-2">
                  <button
                    onClick={() => handleDelete(a.id)}
                    className="bg-red-600 text-white px-2 py-1 rounded"
                  >
                    Delete
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      )}

      {/* Create Admin Modal */}
      {showModal && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex justify-center items-center z-50">
          <div className="bg-white p-6 rounded shadow-md w-full max-w-md">
            <h2 className="text-xl font-bold mb-4">Create New Admin</h2>
            {formError && <p className="text-red-600 mb-2">{formError}</p>}
            {formSuccess && <p className="text-green-600 mb-2">{formSuccess}</p>}

            <form onSubmit={handleCreate} className="space-y-3">
              <input
                type="text"
                placeholder="Name"
                value={form.name}
                onChange={(e) => setForm({ ...form, name: e.target.value })}
                className="w-full border p-2 rounded"
                required
              />
              <input
                type="email"
                placeholder="Email"
                value={form.email}
                onChange={(e) => setForm({ ...form, email: e.target.value })}
                className="w-full border p-2 rounded"
                required
              />

              {/* Password */}
              <div className="relative">
                <input
                  type={showPassword ? "text" : "password"}
                  placeholder="Password"
                  value={form.password}
                  onChange={(e) =>
                    setForm({ ...form, password: e.target.value })
                  }
                  className="w-full border p-2 rounded pr-10"
                  required
                />
                <button
                  type="button"
                  onClick={() => setShowPassword((s) => !s)}
                  className="absolute right-2 top-2 p-1"
                >
                  {showPassword ? "🙈" : "👁️"}
                </button>
              </div>

              {/* Confirm Password */}
              <div className="relative">
                <input
                  type={showConfirmPassword ? "text" : "password"}
                  placeholder="Confirm Password"
                  value={form.password_confirmation}
                  onChange={(e) =>
                    setForm({ ...form, password_confirmation: e.target.value })
                  }
                  className="w-full border p-2 rounded pr-10"
                  required
                />
                <button
                  type="button"
                  onClick={() => setShowConfirmPassword((s) => !s)}
                  className="absolute right-2 top-2 p-1"
                >
                  {showConfirmPassword ? "🙈" : "👁️"}
                </button>
              </div>

              <div className="flex justify-end space-x-2 mt-3">
                <button
                  type="button"
                  onClick={() => setShowModal(false)}
                  className="px-4 py-2 rounded border"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-4 py-2 rounded bg-green-600 text-white"
                >
                  Create
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
