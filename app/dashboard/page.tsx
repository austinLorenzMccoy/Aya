"use client"

import { motion } from "framer-motion"
import { Mic, Send, Smartphone, TrendingUp, ArrowUpRight, ArrowDownRight } from "lucide-react"
import { useLanguage } from "@/lib/language-context"

export default function DashboardPage() {
  const { t } = useLanguage()

  return (
    <div className="max-w-7xl mx-auto space-y-6">
      {/* Welcome Section */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="glass rounded-3xl p-6 md:p-8 border border-border"
      >
        <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
          <div>
            <h1 className="text-3xl md:text-4xl font-bold text-foreground mb-2">{t("welcomeToAya")}</h1>
            <p className="text-muted-foreground">{t("speakToGetStarted")}</p>
          </div>

          <button className="group relative">
            <div className="absolute inset-0 bg-primary rounded-2xl blur-xl opacity-50 group-hover:opacity-75 transition-opacity" />
            <div className="relative w-20 h-20 rounded-2xl bg-gradient-to-br from-primary to-secondary flex items-center justify-center shadow-2xl group-hover:scale-105 transition-transform">
              <Mic className="w-10 h-10 text-white" />
            </div>
          </button>
        </div>
      </motion.div>

      {/* Balance & Quick Actions */}
      <div className="grid lg:grid-cols-3 gap-6">
        {/* Balance Card */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="lg:col-span-2 glass rounded-3xl p-6 md:p-8 border border-border"
        >
          <div className="flex items-start justify-between mb-6">
            <div>
              <div className="text-sm text-muted-foreground mb-2">{t("totalBalance")}</div>
              <div className="text-4xl md:text-5xl font-bold text-foreground">₦12,500.00</div>
              <div className="flex items-center gap-2 mt-2">
                <TrendingUp className="w-4 h-4 text-secondary" />
                <span className="text-sm text-secondary font-medium">+8.5% {t("thisMonth")}</span>
              </div>
            </div>

            <div className="px-3 py-1 rounded-full bg-secondary/20 text-secondary text-sm font-medium">
              {t("active")}
            </div>
          </div>

          {/* Recent Activity */}
          <div className="space-y-3">
            <div className="text-sm font-medium text-foreground mb-3">{t("recentActivity")}</div>

            {[
              { type: "sent", name: "Tunde", amount: "1,200", time: `2 ${t("hoursAgo")}` },
              { type: "received", name: "Iya Bolanle", amount: "3,500", time: `5 ${t("hoursAgo")}` },
              { type: "airtime", name: "MTN Recharge", amount: "500", time: t("yesterday") },
            ].map((transaction, index) => (
              <div
                key={index}
                className="flex items-center justify-between p-3 rounded-xl bg-muted/50 hover:bg-muted transition-colors"
              >
                <div className="flex items-center gap-3">
                  <div
                    className={`w-10 h-10 rounded-xl flex items-center justify-center ${
                      transaction.type === "received" ? "bg-secondary/20 text-secondary" : "bg-primary/20 text-primary"
                    }`}
                  >
                    {transaction.type === "received" ? (
                      <ArrowDownRight className="w-5 h-5" />
                    ) : (
                      <ArrowUpRight className="w-5 h-5" />
                    )}
                  </div>
                  <div>
                    <div className="font-medium text-foreground">{transaction.name}</div>
                    <div className="text-sm text-muted-foreground">{transaction.time}</div>
                  </div>
                </div>
                <div
                  className={`font-semibold ${transaction.type === "received" ? "text-secondary" : "text-foreground"}`}
                >
                  {transaction.type === "received" ? "+" : "-"}₦{transaction.amount}
                </div>
              </div>
            ))}
          </div>
        </motion.div>

        {/* Quick Actions */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="glass rounded-3xl p-6 border border-border"
        >
          <div className="text-lg font-semibold text-foreground mb-4">{t("quickActions")}</div>

          <div className="space-y-3">
            <button className="w-full flex items-center gap-3 p-4 rounded-xl bg-gradient-to-r from-primary to-secondary text-white hover:shadow-lg hover:shadow-primary/50 transition-shadow">
              <Send className="w-5 h-5" />
              <span className="font-medium">{t("sendMoney")}</span>
            </button>

            <button className="w-full flex items-center gap-3 p-4 rounded-xl bg-muted hover:bg-muted/80 text-foreground transition-colors">
              <Smartphone className="w-5 h-5" />
              <span className="font-medium">{t("buyAirtime")}</span>
            </button>

            <button className="w-full flex items-center gap-3 p-4 rounded-xl bg-muted hover:bg-muted/80 text-foreground transition-colors">
              <Mic className="w-5 h-5" />
              <span className="font-medium">{t("voiceTransfer")}</span>
            </button>
          </div>

          {/* Tip Card */}
          <div className="mt-6 p-4 rounded-xl bg-accent/10 border border-accent/20">
            <div className="text-sm font-medium text-foreground mb-1">💡 {t("ayaTip")}</div>
            <div className="text-sm text-muted-foreground">{t("tipMessage")}</div>
          </div>
        </motion.div>
      </div>
    </div>
  )
}
