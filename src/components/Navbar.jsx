"use client"

import { useApp } from "../context/AppContext"

export default function Navbar() {
  const { role, setRole } = useApp()

  return (
    <nav className="bg-black text-white px-6 py-4 flex items-center justify-between shadow-md">
      <div className="flex items-center gap-2">
        <span className="text-2xl">💰</span>
        <h1 className="text-xl font-bold">Finance Dashboard</h1>
      </div>

      {/* role switcher */}
      <div className="flex items-center gap-3">
        <span className="text-sm text-blue-100">Role:</span>
        <select
          value={role}
          onChange={(e) => setRole(e.target.value)}
          className="bg-white text-gray-800 text-sm px-3 py-1.5 rounded-md border-none outline-none cursor-pointer font-medium"
        >
          <option value="viewer">👁 Viewer</option>
          <option value="admin">🛠 Admin</option>
        </select>

        {/* show badge based on role */}
        {role === "admin" && (
          <span className="bg-yellow-400 text-yellow-900 text-xs px-2 py-0.5 rounded-full font-semibold">
            ADMIN
          </span>
        )}
      </div>
    </nav>
  )
}
