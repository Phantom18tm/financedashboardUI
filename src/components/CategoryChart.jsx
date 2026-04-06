"use client"

import { useApp } from "../context/AppContext"
import { PieChart, Pie, Cell, Tooltip, ResponsiveContainer, Legend } from "recharts"
import { CATEGORY_COLORS } from "../data/transactions"

export default function CategoryChart() {
  const { transactions } = useApp()

  // group expenses by category
  const catMap = {}
  transactions.forEach((t) => {
    if (t.type === "expense") {
      if (!catMap[t.category]) catMap[t.category] = 0
      catMap[t.category] += t.amount
    }
  })

  const data = Object.keys(catMap).map((cat) => ({
    name: cat,
    value: catMap[cat],
  }))

  // sort biggest first
  data.sort((a, b) => b.value - a.value)

  return (
    <div className="bg-white rounded-xl p-5 shadow-sm border border-gray-100">
      <h3 className="text-base font-semibold text-gray-700 mb-4">
        🗂 Spending by Category
      </h3>

      {data.length === 0 ? (
        <p className="text-center text-gray-400 py-10">No expense data</p>
      ) : (
        <ResponsiveContainer width="100%" height={220}>
          <PieChart>
            <Pie
              data={data}
              cx="50%"
              cy="50%"
              innerRadius={55}
              outerRadius={85}
              dataKey="value"
              paddingAngle={3}
            >
              {data.map((entry) => (
                <Cell
                  key={entry.name}
                  fill={CATEGORY_COLORS[entry.name] || "#94a3b8"}
                />
              ))}
            </Pie>
            <Tooltip
              formatter={(value) => ["₹" + value.toLocaleString("en-IN")]}
              contentStyle={{ borderRadius: "8px", fontSize: "13px" }}
            />
            <Legend
              iconType="circle"
              wrapperStyle={{ fontSize: "12px" }}
            />
          </PieChart>
        </ResponsiveContainer>
      )}
    </div>
  )
}
