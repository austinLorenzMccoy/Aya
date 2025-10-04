"use client"

import Link from "next/link"
import { motion } from "framer-motion"
import { Mic, Shield, Globe, Zap, ArrowRight, Play } from "lucide-react"
import { useLanguage } from "@/lib/language-context"
import { LanguageSelector } from "@/components/language-selector"

export default function LandingPage() {
  const { t } = useLanguage()

  return (
    <div className="min-h-screen relative">
      {/* Background image with overlay */}
      <div
        className="fixed inset-0 z-0"
        style={{
          backgroundImage:
            "url('https://images.unsplash.com/photo-1551260627-fd1b6daa6224?w=900&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTl8fGJhbmt8ZW58MHx8MHx8fDA%3D')",
          backgroundSize: "cover",
          backgroundPosition: "center",
          backgroundRepeat: "no-repeat",
        }}
      >
        <div className="absolute inset-0 bg-gradient-to-br from-[#d97706]/70 via-[#0fb69a]/65 to-[#ffb86b]/70" />
      </div>

      {/* Content */}
      <div className="relative z-10">
        {/* Navigation */}
        <nav className="fixed top-0 left-0 right-0 z-50 glass">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex items-center justify-between h-16">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-primary to-secondary flex items-center justify-center">
                  <Mic className="w-6 h-6 text-white" />
                </div>
                <span className="text-xl font-bold text-white">Aya</span>
              </div>

              <div className="hidden md:flex items-center gap-8">
                <a href="#features" className="text-sm text-white/80 hover:text-white transition-colors">
                  {t("features")}
                </a>
                <a href="#how-it-works" className="text-sm text-white/80 hover:text-white transition-colors">
                  {t("howItWorks")}
                </a>
                <a href="#languages" className="text-sm text-white/80 hover:text-white transition-colors">
                  {t("languages")}
                </a>
              </div>

              <div className="flex items-center gap-3">
                <LanguageSelector />
                <Link
                  href="/dashboard"
                  className="px-4 py-2 rounded-full bg-white text-primary font-medium text-sm hover:bg-white/90 transition-colors"
                >
                  {t("getStarted")}
                </Link>
              </div>
            </div>
          </div>
        </nav>

        {/* Hero Section */}
        <section className="relative pt-32 pb-20 px-4 sm:px-6 lg:px-8 overflow-hidden">
          {/* Decorative elements */}
          <div className="absolute top-20 left-10 w-72 h-72 bg-primary/20 rounded-full blur-3xl" />
          <div className="absolute bottom-20 right-10 w-96 h-96 bg-secondary/20 rounded-full blur-3xl" />

          <div className="max-w-7xl mx-auto relative z-10">
            <div className="grid lg:grid-cols-2 gap-12 items-center">
              {/* Left content */}
              <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}>
                <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass mb-6">
                  <div className="w-2 h-2 rounded-full bg-secondary animate-pulse" />
                  <span className="text-sm text-white/90">{t("voiceFirstBanking")}</span>
                </div>

                <h1 className="text-5xl md:text-7xl font-bold text-white leading-tight mb-6">
                  {t("heroTitle").split(" ").slice(0, 2).join(" ")}{" "}
                  <span className="text-white drop-shadow-lg">{t("heroTitle").split(" ").slice(2).join(" ")}</span>
                </h1>

                <p className="text-xl text-white/90 mb-8 leading-relaxed drop-shadow">{t("heroSubtitle")}</p>

                <div className="flex flex-col sm:flex-row gap-4">
                  <Link
                    href="/dashboard"
                    className="group inline-flex items-center justify-center gap-2 px-8 py-4 rounded-full bg-white text-primary font-semibold text-lg hover:shadow-2xl hover:bg-white/95 transition-all"
                  >
                    {t("enrollNow")}
                    <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
                  </Link>

                  <button className="inline-flex items-center justify-center gap-2 px-8 py-4 rounded-full glass text-white font-semibold text-lg hover:bg-white/20 transition-colors">
                    <Play className="w-5 h-5" />
                    {t("watchDemo")}
                  </button>
                </div>

                {/* Stats */}
                <div className="grid grid-cols-3 gap-6 mt-12">
                  <div>
                    <div className="text-3xl font-bold text-white drop-shadow">4+</div>
                    <div className="text-sm text-white/80">{t("languagesCount")}</div>
                  </div>
                  <div>
                    <div className="text-3xl font-bold text-white drop-shadow">2G</div>
                    <div className="text-sm text-white/80">{t("networkReady")}</div>
                  </div>
                  <div>
                    <div className="text-3xl font-bold text-white drop-shadow">100%</div>
                    <div className="text-sm text-white/80">{t("voiceFirst")}</div>
                  </div>
                </div>
              </motion.div>

              {/* Right content - Phone mockup */}
              <motion.div
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.6, delay: 0.2 }}
                className="relative"
              >
                <div className="relative mx-auto w-full max-w-sm animate-float">
                  {/* Phone frame */}
                  <div className="relative rounded-[3rem] border-8 border-white/20 bg-background overflow-hidden shadow-2xl">
                    <div className="aspect-[9/19]">
                      {/* Status bar */}
                      <div className="h-8 bg-card flex items-center justify-between px-6">
                        <span className="text-xs text-foreground/60">9:41</span>
                        <div className="flex items-center gap-1">
                          <div className="w-4 h-3 border border-foreground/60 rounded-sm" />
                        </div>
                      </div>

                      {/* App content */}
                      <div className="p-6 bg-gradient-to-br from-accent via-accent/80 to-background">
                        <div className="text-center mb-8">
                          <div className="text-sm text-white/80 mb-2">{t("yourBalance")}</div>
                          <div className="text-4xl font-bold text-white">₦12,500</div>
                        </div>

                        {/* Microphone button */}
                        <div className="flex justify-center mb-8">
                          <div className="relative">
                            <div className="absolute inset-0 bg-primary rounded-full blur-xl opacity-50 animate-pulse-glow" />
                            <button className="relative w-24 h-24 rounded-full bg-gradient-to-br from-primary to-secondary flex items-center justify-center shadow-2xl">
                              <Mic className="w-12 h-12 text-white" />
                            </button>
                          </div>
                        </div>

                        <div className="text-center text-white/90 text-sm mb-6">{t("tapToSpeak")}</div>

                        {/* Quick actions */}
                        <div className="grid grid-cols-2 gap-3">
                          <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-4">
                            <div className="text-xs text-white/70 mb-1">{t("sendMoney")}</div>
                            <div className="text-sm font-semibold text-white">{t("voiceTransfer")}</div>
                          </div>
                          <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-4">
                            <div className="text-xs text-white/70 mb-1">{t("buyAirtime")}</div>
                            <div className="text-sm font-semibold text-white">{t("quickTopUp")}</div>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Floating elements */}
                  <motion.div
                    animate={{ y: [0, -10, 0] }}
                    transition={{ duration: 3, repeat: Number.POSITIVE_INFINITY }}
                    className="absolute -top-4 -right-4 glass rounded-2xl p-4 shadow-xl"
                  >
                    <div className="flex items-center gap-2">
                      <Shield className="w-5 h-5 text-secondary" />
                      <span className="text-sm font-medium text-white">{t("secure")}</span>
                    </div>
                  </motion.div>

                  <motion.div
                    animate={{ y: [0, 10, 0] }}
                    transition={{ duration: 3, repeat: Number.POSITIVE_INFINITY, delay: 0.5 }}
                    className="absolute -bottom-4 -left-4 glass rounded-2xl p-4 shadow-xl"
                  >
                    <div className="flex items-center gap-2">
                      <Globe className="w-5 h-5 text-white" />
                      <span className="text-sm font-medium text-white">4 {t("languagesCount")}</span>
                    </div>
                  </motion.div>
                </div>
              </motion.div>
            </div>
          </div>
        </section>

        {/* Features Section */}
        <section id="features" className="py-20 px-4 sm:px-6 lg:px-8 relative">
          <div className="max-w-7xl mx-auto">
            <div className="text-center mb-16">
              <h2 className="text-4xl md:text-5xl font-bold text-white mb-4 drop-shadow-lg">
                {t("builtForEveryone").split(" ").slice(0, -1).join(" ")}{" "}
                <span className="text-white">{t("builtForEveryone").split(" ").slice(-1)}</span>
              </h2>
              <p className="text-xl text-white/90 max-w-2xl mx-auto drop-shadow">{t("bankingAccessible")}</p>
            </div>

            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
              {[
                {
                  icon: Mic,
                  title: t("voiceFirstTitle"),
                  description: t("voiceFirstDesc"),
                  color: "from-primary to-primary/50",
                },
                {
                  icon: Globe,
                  title: t("multilingualTitle"),
                  description: t("multilingualDesc"),
                  color: "from-secondary to-secondary/50",
                },
                {
                  icon: Shield,
                  title: t("secureTitle"),
                  description: t("secureDesc"),
                  color: "from-accent to-accent/50",
                },
                {
                  icon: Zap,
                  title: t("fastLightTitle"),
                  description: t("fastLightDesc"),
                  color: "from-primary to-secondary",
                },
              ].map((feature, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                  viewport={{ once: true }}
                  className="glass rounded-3xl p-6 hover:bg-white/20 transition-colors group"
                >
                  <div
                    className={`w-14 h-14 rounded-2xl bg-gradient-to-br ${feature.color} flex items-center justify-center mb-4 group-hover:scale-110 transition-transform`}
                  >
                    <feature.icon className="w-7 h-7 text-white" />
                  </div>
                  <h3 className="text-xl font-bold text-white mb-2">{feature.title}</h3>
                  <p className="text-white/80 leading-relaxed">{feature.description}</p>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <section className="py-20 px-4 sm:px-6 lg:px-8">
          <div className="max-w-4xl mx-auto">
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.6 }}
              viewport={{ once: true }}
              className="relative rounded-3xl overflow-hidden glass"
            >
              <div className="relative p-12 text-center">
                <h2 className="text-4xl md:text-5xl font-bold text-white mb-4 drop-shadow-lg">{t("readyToStart")}</h2>
                <p className="text-xl text-white/90 mb-8 drop-shadow">{t("joinThousands")}</p>
                <Link
                  href="/dashboard"
                  className="inline-flex items-center gap-2 px-8 py-4 rounded-full bg-white text-primary font-semibold text-lg hover:shadow-2xl hover:bg-white/95 transition-all"
                >
                  {t("enrollVoiceNow")}
                  <ArrowRight className="w-5 h-5" />
                </Link>
              </div>
            </motion.div>
          </div>
        </section>

        {/* Footer */}
        <footer className="border-t border-white/20 py-12 px-4 sm:px-6 lg:px-8">
          <div className="max-w-7xl mx-auto">
            <div className="flex flex-col md:flex-row justify-between items-center gap-6">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-primary to-secondary flex items-center justify-center">
                  <Mic className="w-6 h-6 text-white" />
                </div>
                <span className="text-xl font-bold text-white">Aya</span>
              </div>

              <div className="text-sm text-white/80">© 2025 Aya. {t("voiceBankingForEveryone")}.</div>
            </div>
          </div>
        </footer>
      </div>
    </div>
  )
}
