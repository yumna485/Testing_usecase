"use client"

import { motion } from "framer-motion"
import { Rocket, Layers, Bot, Palette, ShieldCheck, Clock } from "lucide-react"
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card"
import { cn } from "@/components/ui/utils"

const services = [
  {
    title: "Rapid MVP Development",
    description: "Go from idea to launched MVP in 2–4 weeks.",
    icon: Rocket,
    color: "text-primary",
    badge: "2–4 Weeks",
    stats: [
      { label: "Timeline", value: "2–4 weeks" },
      { label: "Deliverable", value: "Working MVP" },
    ],
  },
  {
    title: "Full-Stack SaaS",
    description: "Production-ready SaaS platforms with auth and payments.",
    icon: Layers,
    color: "text-cyan-500",
    badge: "Full-Stack",
    stats: [
      { label: "Stack", value: "Next.js + Node" },
      { label: "DB", value: "PostgreSQL" },
    ],
  },
  {
    title: "AI Integration",
    description: "Embed LLMs, RAG pipelines, and AI agents.",
    icon: Bot,
    color: "text-orange-500",
    badge: "AI-Native",
    stats: [
      { label: "Focus", value: "LLM + RAG" },
      { label: "Use Case", value: "Workflow Automation" },
    ],
  },
  {
    title: "UI/UX Design",
    description: "Wireframes, prototypes, and design systems.",
    icon: Palette,
    color: "text-purple-500",
    badge: "Design-First",
    stats: [
      { label: "Deliverable", value: "Figma + Code" },
      { label: "Process", value: "User Testing" },
    ],
  },
]

export function Services() {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.7 }}
      id="services"
      className="py-20 lg:py-32"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl lg:text-5xl font-bold tracking-tight text-foreground mb-4">
            Everything You Need to Launch
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            From MVP to full-scale SaaS, we handle the build so you can focus on
            growth and customers.
          </p>
        </div>

        {/* Bento Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
          {/* Large card - MVP Development */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="lg:col-span-2"
          >
            <Card hover padding="lg" className="relative overflow-hidden group">
              <div className="absolute top-0 right-0 p-4 opacity-0 group-hover:opacity-100 transition-opacity">
                <ShieldCheck className="w-8 h-8 text-primary/20" />
              </div>
              <CardHeader>
                <CardTitle>Rapid MVP Development</CardTitle>
                <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-primary/10 text-primary text-xs font-semibold mt-2">
                  2–4 Weeks
                </span>
              </CardHeader>
              <CardContent className="space-y-4">
                <p className="text-muted-foreground text-sm leading-relaxed">
                  Go from idea to launched MVP in 2–4 weeks. We ship fast, test fast,
                  and iterate faster so you can validate with real users.
                </p>
                <div className="grid grid-cols-2 gap-4">
                  {services[0].stats.map((s) => (
                    <div key={s.label} className="p-3 rounded-lg bg-muted/50">
                      <div className="text-xs font-medium text-muted-foreground uppercase tracking-wider">
                        {s.label}
                      </div>
                      <div className="text-sm font-medium text-foreground">{s.value}</div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </motion.div>
          {/* Full-Stack SaaS */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
          >
            <Card hover padding="default" className="h-full">
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-semibold">Full-Stack SaaS</CardTitle>
                <Layers className="w-4 h-4 text-muted-foreground" />
              </CardHeader>
              <CardContent className="space-y-4">
                <p className="text-sm text-muted-foreground leading-relaxed">
                  Production-ready platforms with auth, payments, and multi-tenancy.
                </p>
                <div className="grid grid-cols-2 gap-4">
                  {services[1].stats.map((s) => (
                    <div key={s.label} className="p-3 rounded-lg bg-muted/50">
                      <div className="text-xs font-medium text-muted-foreground uppercase tracking-wider">
                        {s.label}
                      </div>
                      <div className="text-sm font-medium text-foreground">{s.value}</div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </motion.div>
          {/* AI Integration */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            <Card hover padding="default" className="h-full">
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-semibold">AI Integration</CardTitle>
                <Bot className="w-4 h-4 text-muted-foreground" />
              </CardHeader>
              <CardContent className="space-y-4">
                <p className="text-sm text-muted-foreground leading-relaxed">
                  Embed LLMs, RAG pipelines, and intelligent agents into your product.
                </p>
                <div className="grid grid-cols-2 gap-4">
                  {services[2].stats.map((s) => (
                    <div key={s.label} className="p-3 rounded-lg bg-muted/50">
                      <div className="text-xs font-medium text-muted-foreground uppercase tracking-wider">
                        {s.label}
                      </div>
                      <div className="text-sm font-medium text-foreground">{s.value}</div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </motion.div>
          {/* UI/UX Design */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.3 }}
          >
            <Card hover padding="default" className="h-full">
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-semibold">UI/UX Design</CardTitle>
                <Palette className="w-4 h-4 text-muted-foreground" />
              </CardHeader>
              <CardContent className="space-y-4">
                <p className="text-sm text-muted-foreground leading-relaxed">
                  User-centered design from wireframes to interactive prototypes.
                </p>
                <div className="grid grid-cols-2 gap-4">
                  {services[3].stats.map((s) => (
                    <div key={s.label} className="p-3 rounded-lg bg-muted/50">
                      <div className="text-xs font-medium text-muted-foreground uppercase tracking-wider">
                        {s.label}
                      </div>
                      <div className="text-sm font-medium text-foreground">{s.value}</div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </motion.div>
          {/* Quick stats card */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.4 }}
            className="lg:col-span-2"
          >
            <Card hover padding="lg" className="bg-gradient-to-br from-primary to-indigo-600 text-primary-foreground">
              <CardHeader>
                <div className="flex items-center gap-2 mb-4">
                  <Clock className="w-5 h-5 text-primary-foreground" />
                  <span className="text-xs font-medium uppercase tracking-wider opacity-80">
                    Why founders choose us
                  </span>
                </div>
                <CardTitle className="text-2xl">Built for speed, priced for startups</CardTitle>
              </CardHeader>
              <CardContent className="grid grid-cols-2 md:grid-cols-4 gap-6">
                <div>
                  <div className="text-2xl font-bold">2–4 wks</div>
                  <div className="text-xs text-primary-foreground/60 uppercase tracking-wider">Time to MVP</div>
                </div>
                <div>
                  <div className="text-2xl font-bold">100%</div>
                  <div className="text-xs text-primary-foreground/60 uppercase tracking-wider">IP ownership</div>
                </div>
                <div>
                  <div className="text-2xl font-bold">US/UK/EU</div>
                  <div className="text-xs text-primary-foreground/60 uppercase tracking-wider">Timezone overlap</div>
                </div>
                <div>
                  <div className="text-2xl font-bold">24/7</div>
                  <div className="text-xs text-primary-foreground/60 uppercase tracking-wider">Slack support</div>
                </div>
              </CardContent>
            </Card>
          </motion.div>
        </div>
      </div>
    </motion.div>
  )
}