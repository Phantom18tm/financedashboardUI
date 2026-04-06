"use client"

import { useApp } from "../context/AppContext"

// helper to format currency in Indian format
function fmt(n) {
  return "₹" + n.toLocaleString("en-IN")
}

export default function SummaryCards() {
  const { transactions } = useApp()

  let totalIncome = 0
  let totalExpense = 0

  transactions.forEach((t) => {
    if (t.type === "income")  totalIncome  += t.amount
    if (t.type === "expense") totalExpense += t.amount
  })

  const balance = totalIncome - totalExpense

  const cards = [
    {
      label: "Total Balance",
      value: fmt(balance),
      icon: "🏦",
      color: "text-blue-600",
      bg: "bg-blue-50",
      border: "border-blue-200",
    },
    {
      label: "Total Income",
      value: fmt(totalIncome),
      icon: "📈",
      color: "text-green-600",
      bg: "bg-green-50",
      border: "border-green-200",
    },
    {
      label: "Total Expenses",
      value: fmt(totalExpense),
      icon: "📉",
      color: "text-red-600",
      bg: "bg-red-50",
      border: "border-red-200",
    },
  ]

  return (
    <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-6">
      {cards.map((card) => (
        <div
          key={card.label}
          className={`rounded-xl p-5 border ${card.bg} ${card.border} shadow-sm`}
        >
          <div className="flex items-center justify-between mb-2">
            <span className="text-sm text-gray-500 uppercase tracking-wide font-medium">
              {card.label}
            </span>
            <span className="text-2xl">{card.icon}</span>
          </div>
          <p className={`text-3xl font-bold ${card.color}`}>{card.value}</p>
        </div>
      ))}
    </div>
  )
}
