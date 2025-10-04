"use client"

import { useState } from "react"
import { motion, AnimatePresence } from "framer-motion"
import { Mic, Play, Check, X } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { useRouter } from "next/navigation"

export default function VoiceCommand() {
  const router = useRouter()
  const [isRecording, setIsRecording] = useState(false)
  const [hasRecorded, setHasRecorded] = useState(false)
  const [showConfirmation, setShowConfirmation] = useState(false)
  const [waveformBars] = useState(Array.from({ length: 20 }, () => Math.random()))

  const handleRecord = () => {
    setIsRecording(true)

    // Simulate recording for 3 seconds
    setTimeout(() => {
      setIsRecording(false)
      setHasRecorded(true)
      setShowConfirmation(true)
    }, 3000)
  }

  const handleConfirm = () => {
    // Simulate transaction processing
    setTimeout(() => {
      router.push("/dashboard/success")
    }, 1500)
  }

  const handleCancel = () => {
    setHasRecorded(false)
    setShowConfirmation(false)
  }

  return (
    <div className="max-w-2xl mx-auto space-y-6">
      <div className="text-center mb-8">
        <h1 className="text-3xl font-bold text-[#2b0b6f] mb-2">Voice Command</h1>
        <p className="text-gray-600">Speak your banking command clearly</p>
      </div>

      {/* Recording Interface */}
      <Card className="p-8">
        <div className="flex flex-col items-center space-y-6">
          {/* Microphone Button */}
          <motion.button
            onClick={handleRecord}
            disabled={isRecording || hasRecorded}
            className={`w-32 h-32 rounded-full flex items-center justify-center transition-all ${
              isRecording
                ? "bg-red-500 animate-pulse-ring"
                : hasRecorded
                  ? "bg-[#0fb69a]"
                  : "bg-[#ffb86b] hover:bg-[#ffb86b]/90"
            } disabled:opacity-50`}
            whileTap={{ scale: 0.95 }}
          >
            <Mic className="h-16 w-16 text-white" />
          </motion.button>

          {/* Status Text */}
          <div className="text-center">
            {isRecording && (
              <motion.p
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                className="text-lg font-semibold text-red-500"
              >
                Listening...
              </motion.p>
            )}
            {!isRecording && !hasRecorded && <p className="text-gray-600">Tap the microphone to start</p>}
            {hasRecorded && (
              <motion.p
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                className="text-lg font-semibold text-[#0fb69a]"
              >
                <Check className="inline h-5 w-5 mr-1" />
                Recording captured
              </motion.p>
            )}
          </div>

          {/* Waveform Visualization */}
          {isRecording && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="flex items-center justify-center gap-1 h-16"
            >
              {waveformBars.map((height, i) => (
                <motion.div
                  key={i}
                  className="w-1 bg-red-500 rounded-full animate-wave"
                  style={{
                    height: `${height * 100}%`,
                    animationDelay: `${i * 0.05}s`,
                  }}
                />
              ))}
            </motion.div>
          )}
        </div>
      </Card>

      {/* Confirmation Card */}
      <AnimatePresence>
        {showConfirmation && (
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -20 }}>
            <Card className="p-6 border-2 border-[#0fb69a]">
              <h3 className="text-xl font-bold text-[#2b0b6f] mb-4">Confirm Your Command</h3>

              {/* Parsed Command */}
              <div className="bg-gray-50 rounded-xl p-4 mb-4">
                <p className="text-sm text-gray-600 mb-2">You said:</p>
                <p className="text-lg font-semibold text-gray-800 mb-3">"Send two thousand naira to Tunde"</p>

                {/* Playback Button */}
                <Button variant="outline" size="sm" className="w-full bg-transparent">
                  <Play className="h-4 w-4 mr-2" />
                  Play Recording
                </Button>
              </div>

              {/* Transaction Details */}
              <div className="space-y-3 mb-6">
                <div className="flex justify-between py-2 border-b">
                  <span className="text-gray-600">Recipient</span>
                  <span className="font-semibold text-gray-800">Tunde Bakare</span>
                </div>
                <div className="flex justify-between py-2 border-b">
                  <span className="text-gray-600">Amount</span>
                  <span className="font-semibold text-gray-800">₦2,000</span>
                </div>
                <div className="flex justify-between py-2">
                  <span className="text-gray-600">Transaction Fee</span>
                  <span className="font-semibold text-[#0fb69a]">Free</span>
                </div>
              </div>

              {/* Action Buttons */}
              <div className="flex gap-3">
                <Button onClick={handleCancel} variant="outline" className="flex-1 h-12 bg-transparent">
                  <X className="h-5 w-5 mr-2" />
                  Cancel
                </Button>
                <Button
                  onClick={handleConfirm}
                  className="flex-1 h-12 bg-[#0fb69a] hover:bg-[#0fb69a]/90 text-white font-semibold"
                >
                  <Check className="h-5 w-5 mr-2" />
                  Confirm
                </Button>
              </div>
            </Card>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Tips */}
      <Card className="p-4 bg-[#ffb86b]/10 border-[#ffb86b]/30">
        <p className="text-sm text-gray-700">
          <strong>Tip:</strong> Speak clearly and mention the amount, recipient name, and action. Example: "Send five
          hundred naira to Mama Ngozi"
        </p>
      </Card>
    </div>
  )
}
