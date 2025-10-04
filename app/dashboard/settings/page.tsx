"use client"

import { motion } from "framer-motion"
import { User, Globe, Shield, Mic, Trash2 } from "lucide-react"
import { useLanguage } from "@/lib/language-context"
import { LanguageSelector } from "@/components/language-selector"

export default function SettingsPage() {
  const { t } = useLanguage()

  return (
    <div className="max-w-4xl mx-auto space-y-6">
      {/* Header */}
      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
        <h1 className="text-3xl md:text-4xl font-bold text-foreground mb-2">{t("settings")}</h1>
        <p className="text-muted-foreground">{t("manageProfile")}</p>
      </motion.div>

      {/* Profile Settings */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.1 }}
        className="glass rounded-3xl p-6 border border-border"
      >
        <div className="flex items-center gap-3 mb-6">
          <div className="w-10 h-10 rounded-xl bg-primary/20 flex items-center justify-center">
            <User className="w-5 h-5 text-primary" />
          </div>
          <h2 className="text-xl font-semibold text-foreground">{t("profile")}</h2>
        </div>

        <div className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-foreground mb-2">{t("fullName")}</label>
            <input
              type="text"
              defaultValue="Iya Bolanle"
              className="w-full px-4 py-3 rounded-xl bg-input border border-border text-foreground focus:outline-none focus:ring-2 focus:ring-primary"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-foreground mb-2">{t("phoneNumber")}</label>
            <input
              type="tel"
              defaultValue="+234 801 234 5678"
              className="w-full px-4 py-3 rounded-xl bg-input border border-border text-foreground focus:outline-none focus:ring-2 focus:ring-primary"
            />
          </div>
        </div>
      </motion.div>

      {/* Voice Settings */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.2 }}
        className="glass rounded-3xl p-6 border border-border"
      >
        <div className="flex items-center gap-3 mb-6">
          <div className="w-10 h-10 rounded-xl bg-secondary/20 flex items-center justify-center">
            <Mic className="w-5 h-5 text-secondary" />
          </div>
          <h2 className="text-xl font-semibold text-foreground">{t("voiceEnrollment")}</h2>
        </div>

        <div className="space-y-4">
          <div className="flex items-center justify-between p-4 rounded-xl bg-muted/50">
            <div>
              <div className="font-medium text-foreground">{t("voiceProfile")}</div>
              <div className="text-sm text-muted-foreground">{t("enrolledOn")} Jan 5, 2025</div>
            </div>
            <span className="px-3 py-1 rounded-full bg-secondary/20 text-secondary text-sm font-medium">
              {t("active")}
            </span>
          </div>

          <button className="w-full px-4 py-3 rounded-xl bg-primary text-primary-foreground font-medium hover:opacity-90 transition-opacity">
            {t("reEnrollVoice")}
          </button>
        </div>
      </motion.div>

      {/* Language Settings */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.3 }}
        className="glass rounded-3xl p-6 border border-border"
      >
        <div className="flex items-center gap-3 mb-6">
          <div className="w-10 h-10 rounded-xl bg-accent/20 flex items-center justify-center">
            <Globe className="w-5 h-5 text-accent" />
          </div>
          <h2 className="text-xl font-semibold text-foreground">{t("languageRegion")}</h2>
        </div>

        <div className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-foreground mb-2">{t("preferredLanguage")}</label>
            <div className="w-full">
              <LanguageSelector />
            </div>
          </div>
        </div>
      </motion.div>

      {/* Privacy Settings */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.4 }}
        className="glass rounded-3xl p-6 border border-border"
      >
        <div className="flex items-center gap-3 mb-6">
          <div className="w-10 h-10 rounded-xl bg-red-500/20 flex items-center justify-center">
            <Shield className="w-5 h-5 text-red-500" />
          </div>
          <h2 className="text-xl font-semibold text-foreground">{t("privacySecurity")}</h2>
        </div>

        <div className="space-y-4">
          <div className="flex items-center justify-between p-4 rounded-xl bg-muted/50">
            <div>
              <div className="font-medium text-foreground">{t("voiceVerification")}</div>
              <div className="text-sm text-muted-foreground">{t("requireVoiceMatch")}</div>
            </div>
            <button className="w-12 h-6 rounded-full bg-secondary relative">
              <div className="absolute right-1 top-1 w-4 h-4 rounded-full bg-white" />
            </button>
          </div>

          <div className="flex items-center justify-between p-4 rounded-xl bg-muted/50">
            <div>
              <div className="font-medium text-foreground">{t("otpFallback")}</div>
              <div className="text-sm text-muted-foreground">{t("useSmsCode")}</div>
            </div>
            <button className="w-12 h-6 rounded-full bg-secondary relative">
              <div className="absolute right-1 top-1 w-4 h-4 rounded-full bg-white" />
            </button>
          </div>

          <button className="w-full flex items-center justify-center gap-2 px-4 py-3 rounded-xl bg-red-500/10 text-red-500 font-medium hover:bg-red-500/20 transition-colors mt-6">
            <Trash2 className="w-5 h-5" />
            {t("deleteVoiceData")}
          </button>
        </div>
      </motion.div>
    </div>
  )
}
