"use client"

import { motion } from "framer-motion"
import { Check, Home, Receipt } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import Link from "next/link"

export default function Success() {
  return (
    <div className="max-w-2xl mx-auto">
      <motion.div
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        className="text-center space-y-6"
      >
        {/* Success Icon */}
        <motion.div
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          transition={{ type: "spring", duration: 0.6, delay: 0.2 }}
          className="w-24 h-24 mx-auto bg-[#0fb69a] rounded-full flex items-center justify-center"
        >
          <Check className="h-12 w-12 text-white" />
        </motion.div>

        <h1 className="text-3xl font-bold text-[#2b0b6f]">Transaction Successful!</h1>
        <p className="text-lg text-gray-600">Your money has been sent</p>

        {/* Receipt Card */}
        <Card className="p-6 text-left">
          <div className="flex items-center gap-2 mb-4 pb-4 border-b">
            <Receipt className="h-5 w-5 text-[#0fb69a]" />
            <h3 className="font-bold text-[#2b0b6f]">Transaction Receipt</h3>
          </div>

          <div className="space-y-3">
            <div className="flex justify-between">
              <span className="text-gray-600">Transaction ID</span>
              <span className="font-mono text-sm font-semibold">TXN-2024-001234</span>
            </div>
            <div className="flex justify-between">
              <span className="text-gray-600">Recipient</span>
              <span className="font-semibold">Tunde Bakare</span>
            </div>
            <div className="flex justify-between">
              <span className="text-gray-600">Amount</span>
              <span className="font-semibold">₦2,000</span>
            </div>
            <div className="flex justify-between">
              <span className="text-gray-600">Date & Time</span>
              <span className="font-semibold">Jan 10, 2025 • 2:45 PM</span>
            </div>
            <div className="flex justify-between">
              <span className="text-gray-600">Method</span>
              <span className="font-semibold text-[#ffb86b]">Voice Command</span>
            </div>
            <div className="flex justify-between pt-3 border-t">
              <span className="text-gray-600">Status</span>
              <span className="font-semibold text-[#0fb69a]">Completed</span>
            </div>
          </div>
        </Card>

        {/* Actions */}
        <div className="flex flex-col sm:flex-row gap-3 pt-4">
          <Link href="/dashboard" className="flex-1">
            <Button variant="outline" className="w-full h-12 bg-transparent">
              <Home className="h-5 w-5 mr-2" />
              Back to Dashboard
            </Button>
          </Link>
          <Button className="flex-1 h-12 bg-[#0fb69a] hover:bg-[#0fb69a]/90 text-white">Share Receipt</Button>
        </div>
      </motion.div>
    </div>
  )
}
