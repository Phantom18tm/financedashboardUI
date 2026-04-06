"use client"

import { useApp } from "../context/AppContext"
import {
  BarChart, Bar, XAxis, YAxis, CartesianGrid,
  Tooltip, ResponsiveContainer, Legend
} from "recharts"

// format short currency for chart labels
function shortFmt(val) {
  if (val >= 1000) return "₹" + (val / 1000).toFixed(0) + "k"
  return "₹" + val
}

const MONTH_NAMES = {
  "01": "Jan", "02": "Feb", "03": "Mar", "04": "Apr",
  "05": "May", "06": "Jun", "07": "Jul", "08": "Aug",
  "09": "Sep", "10": "Oct", "11": "Nov", "12": "Dec",
}

export default function MonthlyChart() {
  const { transactions } = useApp()

  // group income and expense by month
  const monthMap = {}

  transactions.forEach((t) => {
    const month = t.date.substring(0, 7) // "2026-03"
    if (!monthMap[month]) {
      monthMap[month] = { income: 0, expense: 0 }
    }
    if (t.type === "income")  monthMap[month].income  += t.amount
    if (t.type === "expense") monthMap[month].expense += t.amount
  })

  const data = Object.keys(monthMap)
    .sort()
    .map((m) => ({
      name: MONTH_NAMES[m.substring(5)] + " " + m.substring(2, 4),
      Income: monthMap[m].income,
      Expense: monthMap[m].expense,
    }))

  return (
    <div className="bg-white rounded-xl p-5 shadow-sm border border-gray-100">
      <h3 className="text-base font-semibold text-gray-700 mb-4">
        📅 Monthly Income vs Expense
      </h3>

      {data.length === 0 ? (
        <p className="text-center text-gray-400 py-10">No data available</p>
      ) : (
        <ResponsiveContainer width="100%" height={220}>
          <BarChart data={data} barGap={4}>
            <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
            <XAxis dataKey="name" tick={{ fontSize: 12 }} />
            <YAxis tickFormatter={shortFmt} tick={{ fontSize: 11 }} />
            <Tooltip
              formatter={(value) => ["₹" + value.toLocaleString("en-IN")]}
              contentStyle={{ borderRadius: "8px", fontSize: "13px" }}
            />
            <Legend wrapperStyle={{ fontSize: "13px" }} />
            <Bar dataKey="Income"  fill="#22c55e" radius={[4, 4, 0, 0]} />
            <Bar dataKey="Expense" fill="#ef4444" radius={[4, 4, 0, 0]} />
          </BarChart>
        </ResponsiveContainer>
      )}
    </div>
  )
}
