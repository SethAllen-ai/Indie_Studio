import React, { useState } from "react";

export default function Login({ onLoginSuccess }) {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();

    // Hardcoded credentials
    const hardcodedUsername = "admin";
    const hardcodedPassword = "password123";

    if (username === hardcodedUsername && password === hardcodedPassword) {
      setError("");
      onLoginSuccess({ username, full_name: "Admin User", role: "admin" });
    } else {
      setError("Invalid username or password");
    }
  };

  return (
    <div className="min-h-screen bg-gray-900 flex items-center justify-center px-4">
      <form
        onSubmit={handleSubmit}
        className="bg-gray-800 p-8 rounded-lg shadow-lg w-full max-w-sm"
      >
        <h2 className="text-2xl font-bold text-white mb-6 text-center">
          Admin Login
        </h2>

        <label className="block mb-2 text-gray-300">Username</label>
        <input
          type="text"
          className="w-full mb-4 p-2 rounded bg-gray-700 text-white border border-gray-600"
          value={username}
          onChange={(e) => setUsername(e.target.value)}
          autoComplete="username"
        />

        <label className="block mb-2 text-gray-300">Password</label>
        <input
          type="password"
          className="w-full mb-4 p-2 rounded bg-gray-700 text-white border border-gray-600"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          autoComplete="current-password"
        />

        {error && (
          <div className="mb-4 text-red-500 text-center font-semibold">{error}</div>
        )}

        <button
          type="submit"
          className="w-full py-2 bg-gradient-to-r from-purple-600 to-blue-600 rounded text-white hover:from-purple-700 hover:to-blue-700 transition"
        >
          Sign In
        </button>
      </form>
    </div>
  );
}
