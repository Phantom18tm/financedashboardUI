import "./globals.css"
import { AppProvider } from "../context/AppContext"

export const metadata = {
  title: "Finance Dashboard",
  description: "Track your income and expenses",
}

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body className="bg-slate-50 min-h-screen">
        <AppProvider>
          {children}
        </AppProvider>
      </body>
    </html>
  )
}
