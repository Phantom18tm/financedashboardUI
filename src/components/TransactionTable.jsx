"use client"

import { useApp } from "../context/AppContext"

function fmt(n) {
  return "₹" + n.toLocaleString("en-IN")
}

export default function TransactionTable() {
  const { transactions, filters, deleteTransaction, role } = useApp()

  // apply filters
  let filtered = transactions.filter((t) => {
    const searchMatch =
      t.desc.toLowerCase().includes(filters.search.toLowerCase()) ||
      t.category.toLowerCase().includes(filters.search.toLowerCase())
    const typeMatch = filters.type === "all" || t.type === filters.type
    const catMatch  = filters.category === "all" || t.category === filters.category
    return searchMatch && typeMatch && catMatch
  })

  // apply sort
  filtered = [...filtered].sort((a, b) => {
    if (filters.sortBy === "date-desc")   return b.date.localeCompare(a.date)
    if (filters.sortBy === "date-asc")    return a.date.localeCompare(b.date)
    if (filters.sortBy === "amount-desc") return b.amount - a.amount
    if (filters.sortBy === "amount-asc")  return a.amount - b.amount
    return 0
  })

  if (filtered.length === 0) {
    return (
      <div className="bg-white rounded-xl p-10 text-center text-gray-400 border border-gray-100 shadow-sm">
        <p className="text-4xl mb-3">🔍</p>
        <p className="text-base">No transactions found</p>
        <p className="text-sm mt-1">Try changing the filters</p>
      </div>
    )
  }

  return (
    <div className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden">
      <div className="overflow-x-auto">
        <table className="w-full text-sm">
          <thead className="bg-gray-50 border-b border-gray-100">
            <tr>
              <th className="text-left px-4 py-3 text-gray-500 font-semibold">Date</th>
              <th className="text-left px-4 py-3 text-gray-500 font-semibold">Description</th>
              <th className="text-left px-4 py-3 text-gray-500 font-semibold">Category</th>
              <th className="text-left px-4 py-3 text-gray-500 font-semibold">Type</th>
              <th className="text-left px-4 py-3 text-gray-500 font-semibold">Amount</th>
              {role === "admin" && (
                <th className="text-left px-4 py-3 text-gray-500 font-semibold">Action</th>
              )}
            </tr>
          </thead>
          <tbody>
            {filtered.map((t, i) => (
              <tr
                key={t.id}
                className={`border-t border-gray-50 hover:bg-gray-50 transition-colors ${
                  i % 2 === 0 ? "" : "bg-slate-50/40"
                }`}
              >
                <td className="px-4 py-3 text-gray-600">{t.date}</td>
                <td className="px-4 py-3 font-medium text-gray-800">{t.desc}</td>
                <td className="px-4 py-3 text-gray-600">{t.category}</td>
                <td className="px-4 py-3">
                  <span
                    className={`px-2.5 py-0.5 rounded-full text-xs font-semibold ${
                      t.type === "income"
                        ? "bg-green-100 text-green-700"
                        : "bg-red-100 text-red-600"
                    }`}
                  >
                    {t.type}
                  </span>
                </td>
                <td
                  className={`px-4 py-3 font-semibold ${
                    t.type === "income" ? "text-green-600" : "text-red-500"
                  }`}
                >
                  {t.type === "income" ? "+" : "-"}{fmt(t.amount)}
                </td>
                {role === "admin" && (
                  <td className="px-4 py-3">
                    <button
                      onClick={() => {
                        if (confirm("Delete this transaction?")) {
                          deleteTransaction(t.id)
                        }
                      }}
                      className="text-xs border border-red-300 text-red-400 px-2.5 py-1 rounded-md hover:bg-red-50 transition-colors"
                    >
                      Delete
                    </button>
                  </td>
                )}
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* count shown */}
      <div className="px-4 py-2.5 bg-gray-50 border-t border-gray-100 text-xs text-gray-400">
        Showing {filtered.length} of {transactions.length} transactions
      </div>
    </div>
  )
}
