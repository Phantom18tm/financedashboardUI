"use client"

import { useState } from "react"
import { useApp } from "../context/AppContext"
import { CATEGORIES } from "../data/transactions"

export default function AddTransactionForm() {
  const { addTransaction, role } = useApp()

  const [form, setForm] = useState({
    desc: "",
    amount: "",
    date: "",
    category: "Food",
    type: "expense",
  })

  const [error, setError] = useState("")

  // only admin can see this form
  if (role !== "admin") return null

  function handleChange(e) {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }))
  }

  function handleSubmit(e) {
    e.preventDefault()
    setError("")

    // simple validation
    if (!form.desc.trim()) return setError("Description is required")
    if (!form.amount || Number(form.amount) <= 0) return setError("Enter a valid amount")
    if (!form.date) return setError("Date is required")

    addTransaction({
      desc: form.desc.trim(),
      amount: Number(form.amount),
      date: form.date,
      category: form.category,
      type: form.type,
    })

    // reset form
    setForm({ desc: "", amount: "", date: "", category: "Food", type: "expense" })
  }

  return (
    <div className="bg-white rounded-xl p-5 shadow-sm border border-gray-100 mb-5">
      <h3 className="text-base font-semibold text-gray-700 mb-4">➕ Add Transaction</h3>

      <form onSubmit={handleSubmit}>
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-3 mb-3">
          <input
            name="desc"
            value={form.desc}
            onChange={handleChange}
            placeholder="Description"
            className="border border-gray-200 rounded-lg px-3 py-2 text-sm outline-none focus:border-blue-400"
          />
          <input
            name="amount"
            type="number"
            value={form.amount}
            onChange={handleChange}
            placeholder="Amount (₹)"
            className="border border-gray-200 rounded-lg px-3 py-2 text-sm outline-none focus:border-blue-400"
          />
          <input
            name="date"
            type="date"
            value={form.date}
            onChange={handleChange}
            className="border border-gray-200 rounded-lg px-3 py-2 text-sm outline-none focus:border-blue-400"
          />
          <select
            name="category"
            value={form.category}
            onChange={handleChange}
            className="border border-gray-200 rounded-lg px-3 py-2 text-sm outline-none focus:border-blue-400"
          >
            {CATEGORIES.map((cat) => (
              <option key={cat} value={cat}>{cat}</option>
            ))}
          </select>
          <select
            name="type"
            value={form.type}
            onChange={handleChange}
            className="border border-gray-200 rounded-lg px-3 py-2 text-sm outline-none focus:border-blue-400"
          >
            <option value="expense">Expense</option>
            <option value="income">Income</option>
          </select>
          <button
            type="submit"
            className="bg-blue-600 hover:bg-blue-700 text-white rounded-lg px-4 py-2 text-sm font-medium transition-colors"
          >
            Add Transaction
          </button>
        </div>

        {/* error message */}
        {error && (
          <p className="text-red-500 text-sm mt-1">{error}</p>
        )}
      </form>
    </div>
  )
}
