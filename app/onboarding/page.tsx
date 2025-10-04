"use client"

import { useState } from "react"
import { motion, AnimatePresence } from "framer-motion"
import { Mic, Check, Globe } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Card } from "@/components/ui/card"
import { useRouter } from "next/navigation"

const languages = [
  { code: "en", name: "English", greeting: "Welcome to Aya" },
  { code: "pcm", name: "Pidgin", greeting: "Welcome to Aya" },
  { code: "yo", name: "Yoruba", greeting: "Ẹ káàbọ̀ sí Aya" },
]

const enrollmentPhrases = ["Send money to my friend", "Check my account balance", "Buy airtime for my phone"]

export default function Onboarding() {
  const router = useRouter()
  const [step, setStep] = useState(1)
  const [language, setLanguage] = useState("")
  const [phone, setPhone] = useState("")
  const [otp, setOtp] = useState("")
  const [name, setName] = useState("")
  const [recordingPhrase, setRecordingPhrase] = useState(0)
  const [isRecording, setIsRecording] = useState(false)
  const [completedPhrases, setCompletedPhrases] = useState<number[]>([])

  const handleLanguageSelect = (lang: string) => {
    setLanguage(lang)
    setTimeout(() => setStep(2), 500)
  }

  const handlePhoneSubmit = () => {
    if (phone.length >= 10) {
      // Simulate OTP send
      setStep(3)
    }
  }

  const handleOtpSubmit = () => {
    if (otp.length === 6) {
      setStep(4)
    }
  }

  const handleNameSubmit = () => {
    if (name.trim()) {
      setStep(5)
    }
  }

  const handleRecording = (phraseIndex: number) => {
    setRecordingPhrase(phraseIndex)
    setIsRecording(true)

    // Simulate recording for 3 seconds
    setTimeout(() => {
      setIsRecording(false)
      setCompletedPhrases([...completedPhrases, phraseIndex])

      // If all phrases recorded, move to completion
      if (completedPhrases.length === 2) {
        setTimeout(() => setStep(6), 1000)
      }
    }, 3000)
  }

  const handleComplete = () => {
    router.push("/dashboard")
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-[#2b0b6f] via-[#0fb69a] to-[#ffb86b] flex items-center justify-center p-4">
      <Card className="w-full max-w-2xl p-8 bg-white/95 backdrop-blur-lg shadow-2xl">
        <AnimatePresence mode="wait">
          {/* Step 1: Language Selection */}
          {step === 1 && (
            <motion.div
              key="language"
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              className="space-y-6"
            >
              <div className="text-center mb-8">
                <Globe className="h-16 w-16 mx-auto mb-4 text-[#0fb69a]" />
                <h2 className="text-3xl font-bold text-[#2b0b6f] mb-2">Choose Your Language</h2>
                <p className="text-gray-600">Select the language you're most comfortable with</p>
              </div>

              <div className="grid gap-4">
                {languages.map((lang) => (
                  <Button
                    key={lang.code}
                    onClick={() => handleLanguageSelect(lang.code)}
                    size="lg"
                    variant="outline"
                    className="h-20 text-lg font-semibold border-2 hover:border-[#0fb69a] hover:bg-[#0fb69a]/10"
                  >
                    <div className="flex items-center justify-between w-full">
                      <span>{lang.name}</span>
                      <span className="text-sm text-gray-500">{lang.greeting}</span>
                    </div>
                  </Button>
                ))}
              </div>
            </motion.div>
          )}

          {/* Step 2: Phone Number */}
          {step === 2 && (
            <motion.div
              key="phone"
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              className="space-y-6"
            >
              <div className="text-center mb-8">
                <h2 className="text-3xl font-bold text-[#2b0b6f] mb-2">Enter Your Phone Number</h2>
                <p className="text-gray-600">We'll send you a verification code</p>
              </div>

              <div className="space-y-4">
                <Input
                  type="tel"
                  placeholder="080 1234 5678"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  className="h-14 text-lg text-center"
                  maxLength={11}
                />
                <Button
                  onClick={handlePhoneSubmit}
                  disabled={phone.length < 10}
                  className="w-full h-14 bg-[#0fb69a] hover:bg-[#0fb69a]/90 text-white text-lg font-semibold"
                >
                  Send Verification Code
                </Button>
              </div>
            </motion.div>
          )}

          {/* Step 3: OTP Verification */}
          {step === 3 && (
            <motion.div
              key="otp"
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              className="space-y-6"
            >
              <div className="text-center mb-8">
                <h2 className="text-3xl font-bold text-[#2b0b6f] mb-2">Enter Verification Code</h2>
                <p className="text-gray-600">Code sent to {phone}</p>
              </div>

              <div className="space-y-4">
                <Input
                  type="text"
                  placeholder="000000"
                  value={otp}
                  onChange={(e) => setOtp(e.target.value.replace(/\D/g, ""))}
                  className="h-14 text-2xl text-center tracking-widest"
                  maxLength={6}
                />
                <Button
                  onClick={handleOtpSubmit}
                  disabled={otp.length !== 6}
                  className="w-full h-14 bg-[#0fb69a] hover:bg-[#0fb69a]/90 text-white text-lg font-semibold"
                >
                  Verify Code
                </Button>
              </div>
            </motion.div>
          )}

          {/* Step 4: Name */}
          {step === 4 && (
            <motion.div
              key="name"
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              className="space-y-6"
            >
              <div className="text-center mb-8">
                <h2 className="text-3xl font-bold text-[#2b0b6f] mb-2">What's Your Name?</h2>
                <p className="text-gray-600">Help us personalize your experience</p>
              </div>

              <div className="space-y-4">
                <Input
                  type="text"
                  placeholder="Enter your full name"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  className="h-14 text-lg text-center"
                />
                <Button
                  onClick={handleNameSubmit}
                  disabled={!name.trim()}
                  className="w-full h-14 bg-[#0fb69a] hover:bg-[#0fb69a]/90 text-white text-lg font-semibold"
                >
                  Continue
                </Button>
              </div>
            </motion.div>
          )}

          {/* Step 5: Voice Enrollment */}
          {step === 5 && (
            <motion.div
              key="voice"
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              className="space-y-6"
            >
              <div className="text-center mb-8">
                <Mic className="h-16 w-16 mx-auto mb-4 text-[#ffb86b]" />
                <h2 className="text-3xl font-bold text-[#2b0b6f] mb-2">Enroll Your Voice</h2>
                <p className="text-gray-600">Record these 3 phrases to secure your account</p>
              </div>

              <div className="space-y-4">
                {enrollmentPhrases.map((phrase, index) => (
                  <div
                    key={index}
                    className={`p-6 rounded-xl border-2 transition-all ${
                      completedPhrases.includes(index)
                        ? "border-[#0fb69a] bg-[#0fb69a]/10"
                        : "border-gray-200 bg-gray-50"
                    }`}
                  >
                    <div className="flex items-center justify-between mb-3">
                      <span className="font-semibold text-[#2b0b6f]">Phrase {index + 1}</span>
                      {completedPhrases.includes(index) && <Check className="h-5 w-5 text-[#0fb69a]" />}
                    </div>
                    <p className="text-lg mb-4 text-gray-700">"{phrase}"</p>
                    <Button
                      onClick={() => handleRecording(index)}
                      disabled={isRecording || completedPhrases.includes(index)}
                      className={`w-full h-12 ${
                        isRecording && recordingPhrase === index
                          ? "bg-red-500 hover:bg-red-600 animate-pulse-ring"
                          : completedPhrases.includes(index)
                            ? "bg-[#0fb69a] hover:bg-[#0fb69a]"
                            : "bg-[#ffb86b] hover:bg-[#ffb86b]/90"
                      } text-white font-semibold`}
                    >
                      {completedPhrases.includes(index) ? (
                        <>
                          <Check className="mr-2 h-5 w-5" />
                          Recorded
                        </>
                      ) : isRecording && recordingPhrase === index ? (
                        <>
                          <Mic className="mr-2 h-5 w-5 animate-pulse" />
                          Recording...
                        </>
                      ) : (
                        <>
                          <Mic className="mr-2 h-5 w-5" />
                          Tap to Record
                        </>
                      )}
                    </Button>
                  </div>
                ))}
              </div>
            </motion.div>
          )}

          {/* Step 6: Completion */}
          {step === 6 && (
            <motion.div
              key="complete"
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              className="text-center space-y-6 py-8"
            >
              <motion.div
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                transition={{ type: "spring", duration: 0.6 }}
                className="w-24 h-24 mx-auto bg-[#0fb69a] rounded-full flex items-center justify-center"
              >
                <Check className="h-12 w-12 text-white" />
              </motion.div>
              <h2 className="text-3xl font-bold text-[#2b0b6f]">All Set, {name}!</h2>
              <p className="text-lg text-gray-600 max-w-md mx-auto">
                Your voice is enrolled and your account is ready. Start banking with your voice now!
              </p>
              <Button
                onClick={handleComplete}
                size="lg"
                className="bg-[#0fb69a] hover:bg-[#0fb69a]/90 text-white text-lg font-semibold px-12 py-6 rounded-full"
              >
                Go to Dashboard
              </Button>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Progress indicator */}
        {step < 6 && (
          <div className="mt-8 flex justify-center gap-2">
            {[1, 2, 3, 4, 5].map((s) => (
              <div
                key={s}
                className={`h-2 rounded-full transition-all ${
                  s === step ? "w-8 bg-[#0fb69a]" : s < step ? "w-2 bg-[#0fb69a]" : "w-2 bg-gray-300"
                }`}
              />
            ))}
          </div>
        )}
      </Card>
    </div>
  )
}
