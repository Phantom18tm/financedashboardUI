"use client"

import { useApp } from "../context/AppContext"
import { CATEGORY_COLORS } from "../data/transactions"

function fmt(n) {
  return "₹" + n.toLocaleString("en-IN")
}

const MONTH_NAMES = {
  "01":"Jan","02":"Feb","03":"Mar","04":"Apr","05":"May","06":"Jun",
  "07":"Jul","08":"Aug","09":"Sep","10":"Oct","11":"Nov","12":"Dec",
}

export default function InsightsSection() {
  const { transactions } = useApp()

  // totals
  let totalIncome = 0
  let totalExpense = 0
  const catMap = {}
  const monthExpMap = {}

  transactions.forEach((t) => {
    if (t.type === "income")  totalIncome  += t.amount
    if (t.type === "expense") {
      totalExpense += t.amount
      catMap[t.category] = (catMap[t.category] || 0) + t.amount

      const month = t.date.substring(0, 7)
      monthExpMap[month] = (monthExpMap[month] || 0) + t.amount
    }
  })

  const savingsRate = totalIncome > 0
    ? Math.round(((totalIncome - totalExpense) / totalIncome) * 100)
    : 0

  // top category
  let topCat = null
  let topCatAmt = 0
  Object.keys(catMap).forEach((k) => {
    if (catMap[k] > topCatAmt) {
      topCatAmt = catMap[k]
      topCat = k
    }
  })

  // monthly comparison
  const months = Object.keys(monthExpMap).sort()
  let monthCompareText = "Not enough data yet"
  let monthCompareColor = "text-gray-600"
  if (months.length >= 2) {
    const last = monthExpMap[months[months.length - 1]]
    const prev = monthExpMap[months[months.length - 2]]
    const diff = last - prev
    const mn1 = MONTH_NAMES[months[months.length-2].substring(5)]
    const mn2 = MONTH_NAMES[months[months.length-1].substring(5)]
    if (diff > 0) {
      monthCompareText = `Spent ${fmt(diff)} more in ${mn2} than ${mn1}`
      monthCompareColor = "text-red-500"
    } else if (diff < 0) {
      monthCompareText = `Saved ${fmt(Math.abs(diff))} more in ${mn2} vs ${mn1} 🎉`
      monthCompareColor = "text-green-600"
    } else {
      monthCompareText = "Same as last month"
    }
  }

  const insights = [
    {
      icon: "🔥",
      label: "Top Spending Category",
      value: topCat || "—",
      sub: topCat ? fmt(topCatAmt) + " total" : "No expenses yet",
      valueColor: topCat ? `text-[${CATEGORY_COLORS[topCat]}]` : "text-gray-600",
    },
    {
      icon: "📊",
      label: "Monthly Comparison",
      value: "",
      sub: monthCompareText,
      subColor: monthCompareColor,
    },
    {
      icon: "💸",
      label: "Savings Rate",
      value: savingsRate + "%",
      sub: "of total income saved",
      valueColor: savingsRate >= 30
        ? "text-green-600"
        : savingsRate >= 10
        ? "text-yellow-600"
        : "text-red-500",
    },
    {
      icon: "🧾",
      label: "Total Transactions",
      value: transactions.length,
      sub: `${transactions.filter(t => t.type === "income").length} income · ${transactions.filter(t => t.type === "expense").length} expenses`,
    },
    {
      icon: "💰",
      label: "Avg Expense",
      value: totalExpense > 0
        ? fmt(Math.round(totalExpense / transactions.filter(t => t.type === "expense").length))
        : "—",
      sub: "per transaction",
    },
    {
      icon: "📅",
      label: "Net Balance",
      value: fmt(totalIncome - totalExpense),
      sub: "income minus expenses",
      valueColor: (totalIncome - totalExpense) >= 0 ? "text-blue-600" : "text-red-500",
    },
  ]

  return (
    <div>
      <h2 className="text-base font-semibold text-gray-700 mb-4">💡 Your Insights</h2>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {insights.map((item) => (
          <div
            key={item.label}
            className="bg-white rounded-xl p-5 border border-gray-100 shadow-sm"
          >
            <div className="flex items-center gap-2 mb-2">
              <span className="text-xl">{item.icon}</span>
              <span className="text-xs text-gray-400 uppercase font-medium tracking-wide">
                {item.label}
              </span>
            </div>
            {item.value !== "" && (
              <p className={`text-2xl font-bold mb-1 ${item.valueColor || "text-gray-800"}`}>
                {item.value}
              </p>
            )}
            <p className={`text-sm ${item.subColor || "text-gray-400"}`}>{item.sub}</p>
          </div>
        ))}
      </div>
    </div>
  )
}
