"use client"

import { useApp } from "../context/AppContext"
import { CATEGORIES } from "../data/transactions"

export default function FilterBar() {
  const { filters, updateFilter } = useApp()

  return (
    <div className="flex flex-wrap gap-3 mb-4">
      {/* search input */}
      <input
        type="text"
        value={filters.search}
        onChange={(e) => updateFilter("search", e.target.value)}
        placeholder="🔍 Search..."
        className="flex-1 min-w-[180px] border border-gray-200 rounded-lg px-3 py-2 text-sm outline-none focus:border-blue-400"
      />

      {/* type filter */}
      <select
        value={filters.type}
        onChange={(e) => updateFilter("type", e.target.value)}
        className="border border-gray-200 rounded-lg px-3 py-2 text-sm outline-none focus:border-blue-400"
      >
        <option value="all">All Types</option>
        <option value="income">Income</option>
        <option value="expense">Expense</option>
      </select>

      {/* category filter */}
      <select
        value={filters.category}
        onChange={(e) => updateFilter("category", e.target.value)}
        className="border border-gray-200 rounded-lg px-3 py-2 text-sm outline-none focus:border-blue-400"
      >
        <option value="all">All Categories</option>
        {CATEGORIES.map((cat) => (
          <option key={cat} value={cat}>{cat}</option>
        ))}
      </select>

      {/* sort */}
      <select
        value={filters.sortBy}
        onChange={(e) => updateFilter("sortBy", e.target.value)}
        className="border border-gray-200 rounded-lg px-3 py-2 text-sm outline-none focus:border-blue-400"
      >
        <option value="date-desc">Date (Newest)</option>
        <option value="date-asc">Date (Oldest)</option>
        <option value="amount-desc">Amount (High)</option>
        <option value="amount-asc">Amount (Low)</option>
      </select>
    </div>
  )
}
