"use client"

import { motion } from "framer-motion"
import { Rocket, Users, ShieldCheck, Zap, Globe } from "lucide-react"
import { MagneticButton } from "@/components/ui/button"

const heroStats = [
  { label: "2–4 weeks", value: "Idea to launch", color: "text-primary" },
  { label: "US / UK / EU", value: "International clients", color: "text-cyan-500" },
  { label: "100%", value: "IP ownership retained", color: "text-orange-500" },
]

const clientLogos = [
  "TechStars",
  "Y Combinator",
  "Stripe",
  "Linear",
  "Vercel",
  "Figma",
]

export function Hero() {
  return (
    <section className="relative pt-20 pb-32 lg:pt-32 lg:pb-48 overflow-hidden">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          <div className="space-y-6">
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary/10 border border-primary/20 text-primary text-xs font-medium"
            >
              <Rocket className="w-3 h-3" />
              🚀 From Idea to Launch in 2–4 Weeks
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.1 }}
              className="text-5xl lg:text-6xl font-bold tracking-tight leading-tight text-foreground text-balance"
            >
              We Build & Launch Revenue-Ready{" "}
              <span className="relative">
                SaaS Products & MVPs
                <span className="absolute -bottom-1 left-0 right-0 h-1 bg-primary/20 rounded-full -z-10" />
              </span>
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="text-lg lg:text-xl text-muted-foreground leading-relaxed max-w-xl"
            >
              We help international founders (US, UK & Europe) go from concept
              to live product in weeks, not months. High-performance code,
              pixel-perfect design, and AI-native architecture built to scale.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.3 }}
              className="flex flex-col sm:flex-row gap-4"
            >
              <MagneticButton
                variant="default"
                size="lg"
                shine={true}
                className="flex items-center justify-center gap-2 w-full sm:w-auto"
              >
                Start Your MVP <span className="text-primary/20">→</span>
              </MagneticButton>
              <MagneticButton
                variant="outline"
                size="lg"
                className="flex items-center justify-center gap-2 w-full sm:w-auto"
              >
                View Case Studies
              </MagneticButton>
            </motion.div>

            {/* Social proof strip */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.4 }}
              className="mt-8 flex flex-col sm:flex-row sm:items-center gap-6 border-t border-border pt-6"
            >
              <div className="flex items-center gap-3 text-sm text-muted-foreground">
                <Users className="w-4 h-4 text-muted-foreground" />
                <span>Trusted by founders across US, UK & EU</span>
              </div>
              <div className="flex items-center gap-4 overflow-hidden">
                <div className="animate-[marquee_15s_linear_infinite] flex gap-8 whitespace-nowrap">
                  {clientLogos.map((logo) => (
                    <span
                      key={logo}
                      className="text-muted-foreground/50 text-sm font-medium uppercase tracking-wider"
                    >
                      {logo}
                    </span>
                  ))}
                  {clientLogos.map((logo) => (
                    <span
                      key={logo + "-2"}
                      className="text-muted-foreground/50 text-sm font-medium uppercase tracking-wider"
                    >
                      {logo}
                    </span>
                  ))}
                </div>
              </div>
            </motion.div>
          </div>

          <div className="relative hidden lg:block">
            {/* Floating dashboard mockup */}
            <div className="relative">
              <div className="absolute -inset-1 bg-gradient-to-r from-primary to-cyan-500 rounded-2xl blur opacity-30 animate-[pulse-glow_4s_ease-in-out_infinite]" />
              <div className="relative rounded-2xl bg-white border border-border shadow-2xl overflow-hidden">
                <div className="bg-muted px-4 py-2 flex items-center gap-2">
                  {[1, 2, 3].map((i) => (
                    <div key={i} className="w-3 h-3 rounded-full bg-red-500/40" />
                  ))}
                </div>
                <div className="p-4 space-y-4">
                  <div className="grid grid-cols-3 gap-4">
                    {[1, 2, 3, 4, 5, 6].map((i) => (
                      <div
                        key={i}
                        className="h-16 rounded-lg bg-secondary animate-pulse"
                      />
                    ))}
                  </div>
                  <div className="h-24 rounded-xl bg-secondary animate-pulse" />
                </div>
                <div className="absolute -top-4 -right-4 flex items-center gap-1">
                  <div className="w-2 h-2 rounded-full bg-green-500 animate-pulse" />
                  <span className="text-[10px] font-medium text-green-600">
                    Live: 12.4k users
                  </span>
                </div>
              </div>
            </div>

            {/* Floating badges */}
            <motion.div
              className="absolute -bottom-6 -left-6"
              animate={{ y: [0, -8, 0] }}
              transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
            >
              <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-white border border-border shadow-lg">
                <ShieldCheck className="w-3 h-3 text-green-500" />
                <span className="text-xs font-medium text-foreground">SOC 2 Compliant</span>
              </div>
            </motion.div>

            <motion.div
              className="absolute top-6 -right-6"
              animate={{ y: [0, 8, 0] }}
              transition={{
                duration: 4,
                repeat: Infinity,
                ease: "easeInOut",
                delay: 1,
              }}
            >
              <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-white border border-border shadow-lg">
                <Zap className="w-3 h-3 text-orange-500" />
                <span className="text-xs font-medium text-foreground">AI-Native Stack</span>
              </div>
            </motion.div>

            <motion.div
              className="absolute bottom-1/2 left-1/2 -translate-x-1/2 translate-y-1/2"
              animate={{ y: [0, -10, 0] }}
              transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
            >
              <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-white border border-border shadow-lg">
                <Globe className="w-3 h-3 text-cyan-500" />
                <span className="text-xs font-medium text-foreground">
                  US / UK / EU Timezones
                </span>
              </div>
            </motion.div>
          </div>
        </div>
      </div>

      {/* Hero stats */}
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-2 lg:grid-cols-3 gap-6 pt-12 border-t border-border/50">
          {heroStats.map((stat) => (
            <div key={stat.label} className="p-6 rounded-xl bg-background/50 border border-border/30">
              <div className="text-3xl font-bold text-foreground">{stat.value}</div>
              <div className={cn("text-sm font-medium uppercase tracking-wider", stat.color)}>
                {stat.label}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}