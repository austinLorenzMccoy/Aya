"use client"

import { useState } from "react"
import { motion } from "framer-motion"
import { Users, TrendingUp, Activity, AlertCircle, Download, Search } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"

// Demo admin data
const stats = [
  { label: "Total Users", value: "2,547", change: "+12%", icon: Users, color: "bg-[#0fb69a]" },
  { label: "Total Transactions", value: "15,234", change: "+8%", icon: TrendingUp, color: "bg-[#ffb86b]" },
  { label: "Active Today", value: "1,023", change: "+5%", icon: Activity, color: "bg-[#2b0b6f]" },
  { label: "Pending Confirmations", value: "47", change: "-3%", icon: AlertCircle, color: "bg-red-500" },
]

const recentTransactions = [
  { id: "TXN-001234", user: "Adebayo J.", type: "Transfer", amount: 5000, status: "completed", time: "2 min ago" },
  { id: "TXN-001233", user: "Chioma O.", type: "Airtime", amount: 500, status: "completed", time: "5 min ago" },
  { id: "TXN-001232", user: "Tunde B.", type: "Transfer", amount: 12000, status: "pending", time: "8 min ago" },
  { id: "TXN-001231", user: "Fatima H.", type: "Transfer", amount: 3500, status: "completed", time: "12 min ago" },
  { id: "TXN-001230", user: "Emeka O.", type: "Airtime", amount: 1000, status: "completed", time: "15 min ago" },
]

const pendingConfirmations = [
  { id: "CONF-789", user: "Bola A.", action: "Transfer ₦8,000 to Yusuf", time: "3 min ago" },
  { id: "CONF-788", user: "Ngozi M.", action: "Buy ₦2,000 MTN airtime", time: "7 min ago" },
  { id: "CONF-787", user: "Adeola K.", action: "Transfer ₦15,000 to Chioma", time: "10 min ago" },
]

export default function AdminDashboard() {
  const [searchQuery, setSearchQuery] = useState("")
  const [statusFilter, setStatusFilter] = useState("all")

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-[#2b0b6f]">Admin Dashboard</h1>
          <p className="text-gray-600">Monitor and manage Aya platform</p>
        </div>
        <Button variant="outline" size="sm">
          <Download className="h-4 w-4 mr-2" />
          Export Report
        </Button>
      </div>

      {/* Stats Grid */}
      <div className="grid md:grid-cols-4 gap-4">
        {stats.map((stat, i) => (
          <motion.div
            key={i}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.1 }}
          >
            <Card className="p-4">
              <div className="flex items-center justify-between mb-2">
                <div className={`${stat.color} w-10 h-10 rounded-lg flex items-center justify-center text-white`}>
                  <stat.icon className="h-5 w-5" />
                </div>
                <span
                  className={`text-sm font-semibold ${stat.change.startsWith("+") ? "text-[#0fb69a]" : "text-red-500"}`}
                >
                  {stat.change}
                </span>
              </div>
              <p className="text-2xl font-bold text-gray-800">{stat.value}</p>
              <p className="text-sm text-gray-600">{stat.label}</p>
            </Card>
          </motion.div>
        ))}
      </div>

      {/* Pending Confirmations */}
      <Card className="p-6">
        <h3 className="text-xl font-bold text-[#2b0b6f] mb-4">Pending Confirmations</h3>
        <div className="space-y-3">
          {pendingConfirmations.map((item, i) => (
            <motion.div
              key={item.id}
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: i * 0.1 }}
              className="flex items-center justify-between p-4 bg-amber-50 rounded-lg border border-amber-200"
            >
              <div>
                <p className="font-semibold text-gray-800">{item.user}</p>
                <p className="text-sm text-gray-600">{item.action}</p>
                <p className="text-xs text-gray-500 mt-1">{item.time}</p>
              </div>
              <div className="flex gap-2">
                <Button size="sm" variant="outline">
                  Review
                </Button>
                <Button size="sm" className="bg-[#0fb69a] hover:bg-[#0fb69a]/90 text-white">
                  Approve
                </Button>
              </div>
            </motion.div>
          ))}
        </div>
      </Card>

      {/* Recent Transactions */}
      <Card className="p-6">
        <div className="flex items-center justify-between mb-4">
          <h3 className="text-xl font-bold text-[#2b0b6f]">Recent Transactions</h3>
          <div className="flex gap-3">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-gray-400" />
              <Input
                placeholder="Search transactions..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="pl-9 w-64"
              />
            </div>
            <Select value={statusFilter} onValueChange={setStatusFilter}>
              <SelectTrigger className="w-40">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Status</SelectItem>
                <SelectItem value="completed">Completed</SelectItem>
                <SelectItem value="pending">Pending</SelectItem>
                <SelectItem value="failed">Failed</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="border-b">
                <th className="text-left py-3 px-4 font-semibold text-gray-700">Transaction ID</th>
                <th className="text-left py-3 px-4 font-semibold text-gray-700">User</th>
                <th className="text-left py-3 px-4 font-semibold text-gray-700">Type</th>
                <th className="text-left py-3 px-4 font-semibold text-gray-700">Amount</th>
                <th className="text-left py-3 px-4 font-semibold text-gray-700">Status</th>
                <th className="text-left py-3 px-4 font-semibold text-gray-700">Time</th>
              </tr>
            </thead>
            <tbody>
              {recentTransactions.map((tx, i) => (
                <motion.tr
                  key={tx.id}
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ delay: i * 0.05 }}
                  className="border-b hover:bg-gray-50"
                >
                  <td className="py-3 px-4 font-mono text-sm">{tx.id}</td>
                  <td className="py-3 px-4">{tx.user}</td>
                  <td className="py-3 px-4">{tx.type}</td>
                  <td className="py-3 px-4 font-semibold">₦{tx.amount.toLocaleString()}</td>
                  <td className="py-3 px-4">
                    <span
                      className={`px-2 py-1 rounded-full text-xs font-semibold ${
                        tx.status === "completed"
                          ? "bg-[#0fb69a]/20 text-[#0fb69a]"
                          : tx.status === "pending"
                            ? "bg-amber-100 text-amber-700"
                            : "bg-red-100 text-red-700"
                      }`}
                    >
                      {tx.status}
                    </span>
                  </td>
                  <td className="py-3 px-4 text-sm text-gray-600">{tx.time}</td>
                </motion.tr>
              ))}
            </tbody>
          </table>
        </div>
      </Card>
    </div>
  )
}
