"use client"

import { motion } from "framer-motion"
import { ArrowUpRight, ArrowDownRight, Filter, Download } from "lucide-react"
import { useLanguage } from "@/lib/language-context"

export default function WalletPage() {
  const { t } = useLanguage()

  const transactions = [
    {
      id: 1,
      type: "sent",
      recipient: "Tunde Adebayo",
      amount: 1200,
      date: "2025-01-10",
      time: "14:30",
      status: "completed",
    },
    {
      id: 2,
      type: "received",
      recipient: "Iya Bolanle",
      amount: 3500,
      date: "2025-01-10",
      time: "09:15",
      status: "completed",
    },
    {
      id: 3,
      type: "airtime",
      recipient: "MTN Recharge",
      amount: 500,
      date: "2025-01-09",
      time: "18:45",
      status: "completed",
    },
    {
      id: 4,
      type: "sent",
      recipient: "Chioma Okafor",
      amount: 2000,
      date: "2025-01-09",
      time: "11:20",
      status: "completed",
    },
    {
      id: 5,
      type: "bill",
      recipient: "IKEDC Bill Payment",
      amount: 5000,
      date: "2025-01-08",
      time: "16:00",
      status: "completed",
    },
    {
      id: 6,
      type: "received",
      recipient: "Emeka Nwosu",
      amount: 7500,
      date: "2025-01-08",
      time: "10:30",
      status: "completed",
    },
  ]

  return (
    <div className="max-w-7xl mx-auto space-y-6">
      {/* Header */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4"
      >
        <div>
          <h1 className="text-3xl md:text-4xl font-bold text-foreground mb-2">{t("wallet")}</h1>
          <p className="text-muted-foreground">{t("viewAllTransactions")}</p>
        </div>

        <div className="flex items-center gap-3">
          <button className="flex items-center gap-2 px-4 py-2 rounded-xl bg-muted hover:bg-muted/80 text-foreground transition-colors">
            <Filter className="w-4 h-4" />
            <span className="text-sm font-medium">{t("filter")}</span>
          </button>
          <button className="flex items-center gap-2 px-4 py-2 rounded-xl bg-primary text-primary-foreground hover:opacity-90 transition-opacity">
            <Download className="w-4 h-4" />
            <span className="text-sm font-medium">{t("export")}</span>
          </button>
        </div>
      </motion.div>

      {/* Transactions List */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.1 }}
        className="glass rounded-3xl border border-border overflow-hidden"
      >
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="border-b border-border">
                <th className="text-left p-4 text-sm font-medium text-muted-foreground">{t("type")}</th>
                <th className="text-left p-4 text-sm font-medium text-muted-foreground">{t("recipient")}</th>
                <th className="text-left p-4 text-sm font-medium text-muted-foreground">{t("date")}</th>
                <th className="text-left p-4 text-sm font-medium text-muted-foreground">{t("time")}</th>
                <th className="text-right p-4 text-sm font-medium text-muted-foreground">{t("amount")}</th>
                <th className="text-right p-4 text-sm font-medium text-muted-foreground">{t("status")}</th>
              </tr>
            </thead>
            <tbody>
              {transactions.map((transaction, index) => (
                <motion.tr
                  key={transaction.id}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: index * 0.05 }}
                  className="border-b border-border last:border-0 hover:bg-muted/30 transition-colors"
                >
                  <td className="p-4">
                    <div className="flex items-center gap-2">
                      <div
                        className={`w-8 h-8 rounded-lg flex items-center justify-center ${
                          transaction.type === "received"
                            ? "bg-secondary/20 text-secondary"
                            : "bg-primary/20 text-primary"
                        }`}
                      >
                        {transaction.type === "received" ? (
                          <ArrowDownRight className="w-4 h-4" />
                        ) : (
                          <ArrowUpRight className="w-4 h-4" />
                        )}
                      </div>
                      <span className="text-sm font-medium text-foreground capitalize">{t(transaction.type)}</span>
                    </div>
                  </td>
                  <td className="p-4">
                    <div className="text-sm font-medium text-foreground">{transaction.recipient}</div>
                  </td>
                  <td className="p-4">
                    <div className="text-sm text-muted-foreground">{transaction.date}</div>
                  </td>
                  <td className="p-4">
                    <div className="text-sm text-muted-foreground">{transaction.time}</div>
                  </td>
                  <td className="p-4 text-right">
                    <div
                      className={`text-sm font-semibold ${
                        transaction.type === "received" ? "text-secondary" : "text-foreground"
                      }`}
                    >
                      {transaction.type === "received" ? "+" : "-"}₦{transaction.amount.toLocaleString()}
                    </div>
                  </td>
                  <td className="p-4 text-right">
                    <span className="inline-flex px-2 py-1 rounded-full bg-secondary/20 text-secondary text-xs font-medium">
                      {t(transaction.status)}
                    </span>
                  </td>
                </motion.tr>
              ))}
            </tbody>
          </table>
        </div>
      </motion.div>
    </div>
  )
}
