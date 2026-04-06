"use client"

import { useState } from "react"
import Navbar from "../components/Navbar"
import SummaryCards from "../components/SummaryCards"
import MonthlyChart from "../components/MonthlyChart"
import CategoryChart from "../components/CategoryChart"
import AddTransactionForm from "../components/AddTransactionForm"
import FilterBar from "../components/FilterBar"
import TransactionTable from "../components/TransactionTable"
import InsightsSection from "../components/InsightsSection"

const TABS = ["Dashboard", "Transactions", "Insights"]

export default function Home() {
  const [activeTab, setActiveTab] = useState("Dashboard")

  return (
    <div className="min-h-screen bg-gray-700">
      <Navbar />

      <div className="max-w-6xl mx-auto px-4 py-6">

        {/* tabs */}
        <div className="flex gap-2 mb-6">
          {TABS.map((tab) => (
            <button
              key={tab}
              onClick={() => setActiveTab(tab)}
              className={`px-5 py-2 rounded-lg text-sm font-medium border transition-colors ${
                activeTab === tab
                  ? "bg-blue-600 text-white border-blue-600"
                  : "bg-white text-gray-600 border-gray-200 hover:border-blue-300"
              }`}
            >
              {tab}
            </button>
          ))}
        </div>

        {/* Dashboard Tab */}
        {activeTab === "Dashboard" && (
          <div>
            <SummaryCards />
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
              <MonthlyChart />
              <CategoryChart />
            </div>
          </div>
        )}

        {/* Transactions Tab */}
        {activeTab === "Transactions" && (
          <div>
            <AddTransactionForm />
            <FilterBar />
            <TransactionTable />
          </div>
        )}

        {/* Insights Tab */}
        {activeTab === "Insights" && (
          <InsightsSection />
        )}

      </div>
    </div>
  )
}
