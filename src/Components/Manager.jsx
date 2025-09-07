// Manager.jsx
import React, { useEffect, useState } from "react";
import { ToastContainer, toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

function Manager() {
  const [form, setForm] = useState({ website: "", username: "", password: "" });
  const [showPassword, setShowPassword] = useState(false);
  const [passwordArray, setPasswordArray] = useState([]);
  const [editId, setEditId] = useState(null);
  const [visiblePasswords, setVisiblePasswords] = useState({});

  // Load passwords from backend
  useEffect(() => {
    fetch("http://localhost:3000/")
      .then((res) => res.json())
      .then((data) => setPasswordArray(data))
      .catch((err) => console.error("Error fetching:", err));
  }, []);

  const handleChange = (e) => {
    setForm((prev) => ({
      ...prev,
      [e.target.name]: e.target.value,
    }));
  };

  const savePassword = async (e) => {
    e.preventDefault();

    try {
      if (editId) {
        // Update password
        const res = await fetch(`http://localhost:3000/${editId}`, {
          method: "PUT",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(form),
        });
        if (res.ok) {
          setPasswordArray((prev) =>
            prev.map((p) => (p._id === editId ? { ...p, ...form } : p))
          );
          toast.success("Password updated successfully!");
        }
        setEditId(null);
      } else {
        // Add new password
        const res = await fetch("http://localhost:3000/", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(form),
        });
        const data = await res.json();
        if (res.ok) {
          setPasswordArray((prev) => [...prev, { ...form, _id: data.insertedId }]);
          toast.success("Password saved successfully!");
        }
      }

      setForm({ website: "", username: "", password: "" });
    } catch (err) {
      console.error("Error saving:", err);
      toast.error("Failed to save password.");
    }
  };

  const copyPassword = (password) => {
    navigator.clipboard.writeText(password);
    toast.success("Password copied to clipboard!");
  };

  const deletePassword = async (id) => {
    if (window.confirm("Are you sure you want to delete this password?")) {
      try {
        const res = await fetch(`http://localhost:3000/${id}`, {
          method: "DELETE",
        });
        if (res.ok) {
          setPasswordArray((prev) => prev.filter((p) => p._id !== id));
          toast.info("Password deleted.");
        }
      } catch (err) {
        console.error("Error deleting:", err);
        toast.error("Failed to delete password.");
      }
    }
  };

  const startEditing = (entry) => {
    setForm(entry);
    setEditId(entry._id);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const toggleVisibility = (index) => {
    setVisiblePasswords((prev) => ({
      ...prev,
      [index]: !prev[index],
    }));
  };

  return (
    <>
      <div className="pb-16 relative min-h-screen bg-white overflow-hidden flex flex-col items-center justify-center px-4">
        <h1 className="mt-28 mb-5 text-5xl font-extrabold bg-clip-text text-transparent bg-gradient-to-r from-purple-500 to-pink-500">
          PassGuard Vault
        </h1>
        <h4 className="mb-3 text-xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-purple-500 to-pink-500">
          Your Own Password Manager
        </h4>

        {/* Form */}
        <form
          className="w-full max-w-4xl p-8 flex flex-col space-y-6 bg-white bg-opacity-90 rounded-lg shadow-lg"
          onSubmit={savePassword}
          autoComplete="off"
        >
          <input
            type="text"
            placeholder="Enter Website Name"
            value={form.website}
            name="website"
            onChange={handleChange}
            className="w-full p-4 border rounded-lg"
            required
            autoComplete="off"
          />
          <input
            type="text"
            placeholder="Enter Username"
            value={form.username}
            name="username"
            onChange={handleChange}
            className="w-full p-4 border rounded-lg"
            required
            autoComplete="off"
          />
          <div className="relative">
            <input
              type={showPassword ? "text" : "password"}
              placeholder="Enter Password"
              name="password"
              value={form.password}
              onChange={handleChange}
              className="w-full p-4 border rounded-lg pr-12"
              required
              autoComplete="new-password"
            />
            <button
              type="button"
              onClick={() => setShowPassword((prev) => !prev)}
              className="absolute inset-y-0 right-3 text-purple-600"
            >
              {showPassword ? "🙈" : "👁"}
            </button>
          </div>
          <button
            type="submit"
            className="py-3 bg-purple-500 text-white rounded-lg hover:bg-purple-400 transition"
          >
            {editId ? "Update Password" : "Save Password"}
          </button>
        </form>

        {/* Table */}
        <div className="mt-10 w-full max-w-6xl bg-white rounded-lg shadow-lg p-6">
          <h2 className="text-2xl font-bold mb-4 text-purple-700">Saved Passwords</h2>
          {passwordArray.length === 0 ? (
            <p className="text-gray-500">No passwords saved yet.</p>
          ) : (
            <table className="w-full border border-purple-300">
              <thead>
                <tr className="bg-purple-100">
                  <th className="border px-4 py-2">Website</th>
                  <th className="border px-4 py-2">Username</th>
                  <th className="border px-4 py-2">Password</th>
                  <th className="border px-4 py-2">Actions</th>
                </tr>
              </thead>
              <tbody>
                {passwordArray.map((entry, index) => (
                  <tr key={entry._id} className="odd:bg-white even:bg-purple-50">
                    <td className="border px-4 py-2">{entry.website}</td>
                    <td className="border px-4 py-2">{entry.username}</td>
                    <td className="border px-4 py-2">
                      <div className="flex items-center space-x-2">
                        <span>{visiblePasswords[index] ? entry.password : "••••••••"}</span>
                        <button
                          onClick={() => toggleVisibility(index)}
                          className="px-2 py-1 bg-gray-300 rounded"
                        >
                          {visiblePasswords[index] ? "🙈" : "👁"}
                        </button>
                        <button
                          onClick={() => copyPassword(entry.password)}
                          className="px-2 py-1 bg-blue-500 text-white rounded"
                        >
                          Copy
                        </button>
                      </div>
                    </td>
                    <td className="border px-4 py-2 space-x-2">
                      <button
                        onClick={() => startEditing(entry)}
                        className="px-3 py-1 bg-yellow-400 text-white rounded"
                      >
                        Edit
                      </button>
                      <button
                        onClick={() => deletePassword(entry._id)}
                        className="px-3 py-1 bg-red-600 text-white rounded"
                      >
                        Delete
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          )}
        </div>
      </div>

      <ToastContainer position="top-right" autoClose={2000} />
    </>
  );
}

export default Manager;
