// dummy data for the dashboard
// in real app yeh API se aata

export const initialTransactions = [
  { id: 1,  date: "2026-02-03", desc: "Grocery Shopping",  category: "Food",          type: "expense", amount: 3200  },
  { id: 2,  date: "2026-02-05", desc: "Electricity Bill",  category: "Bills",         type: "expense", amount: 1800  },
  { id: 3,  date: "2026-02-08", desc: "Netflix Sub",       category: "Entertainment", type: "expense", amount: 649   },
  { id: 4,  date: "2026-02-10", desc: "Uber Rides",        category: "Transport",     type: "expense", amount: 950   },
  { id: 5,  date: "2026-02-01", desc: "Salary Feb",        category: "Salary",        type: "income",  amount: 55000 },
  { id: 6,  date: "2026-02-15", desc: "Freelance Project", category: "Other",         type: "income",  amount: 12000 },
  { id: 7,  date: "2026-02-18", desc: "Restaurant dinner", category: "Food",          type: "expense", amount: 1400  },
  { id: 8,  date: "2026-02-22", desc: "Amazon Order",      category: "Shopping",      type: "expense", amount: 2100  },
  { id: 9,  date: "2026-03-01", desc: "Salary March",      category: "Salary",        type: "income",  amount: 55000 },
  { id: 10, date: "2026-03-03", desc: "Grocery",           category: "Food",          type: "expense", amount: 2800  },
  { id: 11, date: "2026-03-05", desc: "Mobile Recharge",   category: "Bills",         type: "expense", amount: 299   },
  { id: 12, date: "2026-03-09", desc: "Movie Tickets",     category: "Entertainment", type: "expense", amount: 800   },
  { id: 13, date: "2026-03-12", desc: "Bus Pass",          category: "Transport",     type: "expense", amount: 500   },
  { id: 14, date: "2026-03-17", desc: "Clothes Shopping",  category: "Shopping",      type: "expense", amount: 3500  },
  { id: 15, date: "2026-03-20", desc: "Freelance March",   category: "Other",         type: "income",  amount: 8000  },
  { id: 16, date: "2026-04-01", desc: "Salary April",      category: "Salary",        type: "income",  amount: 55000 },
  { id: 17, date: "2026-04-02", desc: "Grocery April",     category: "Food",          type: "expense", amount: 2600  },
  { id: 18, date: "2026-04-03", desc: "Electricity April", category: "Bills",         type: "expense", amount: 1700  },
]

export const CATEGORIES = [
  "Food",
  "Shopping",
  "Transport",
  "Bills",
  "Entertainment",
  "Salary",
  "Other",
]

export const CATEGORY_COLORS = {
  Food:          "#f97316",
  Shopping:      "#a855f7",
  Transport:     "#3b82f6",
  Bills:         "#f59e0b",
  Entertainment: "#14b8a6",
  Salary:        "#22c55e",
  Other:         "#94a3b8",
}
