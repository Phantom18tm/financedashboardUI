"use client"

import { createContext, useContext, useState } from "react"
import { initialTransactions } from "../data/transactions"

// Context banaya saari app ki state ke liye
const AppContext = createContext(null)

export function AppProvider({ children }) {
  // transactions state
  const [transactions, setTransactions] = useState(initialTransactions)

  // role state - viewer ya admin
  const [role, setRole] = useState("viewer")

  // filter state for transactions page
  const [filters, setFilters] = useState({
    search: "",
    type: "all",
    category: "all",
    sortBy: "date-desc",
  })

  // add new transaction (only admin kar sakta)
  function addTransaction(newTx) {
    const id = transactions.length > 0 ? Math.max(...transactions.map(t => t.id)) + 1 : 1
    setTransactions(prev => [...prev, { ...newTx, id }])
  }

  // delete transaction
  function deleteTransaction(id) {
    setTransactions(prev => prev.filter(t => t.id !== id))
  }

  // update a filter value
  function updateFilter(key, value) {
    setFilters(prev => ({ ...prev, [key]: value }))
  }

  return (
    <AppContext.Provider value={{
      transactions,
      role,
      setRole,
      filters,
      updateFilter,
      addTransaction,
      deleteTransaction,
    }}>
      {children}
    </AppContext.Provider>
  )
}

// custom hook - easy use ke liye
export function useApp() {
  const ctx = useContext(AppContext)
  if (!ctx) throw new Error("useApp must be inside AppProvider")
  return ctx
}
