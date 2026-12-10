"use client"

import { motion } from "framer-motion"
import { ArrowRight, Code, DollarSign, Users, Zap } from "lucide-react"
import { Card } from "@/components/ui/card"
import { cn } from "@/components/ui/utils"

const projects = [
  {
    title: "InvoiceFlow",
    subtitle: "SaaS Billing Platform",
    description:
      "Automated invoicing and subscription management for freelancers and agencies.",
    metrics: [
      { label: "Build time", value: "3 weeks" },
      { label: "MRR", value: "$15k in 60 days" },
      { label: "Users", value: "2,000+ in 90 days" },
    ],
    tech: ["Next.js", "Stripe", "PostgreSQL", "Tailwind"],
    color: "text-primary",
    icon: Code,
  },
  {
    title: "HealthSync",
    subtitle: "AI-Powered Telehealth",
    description:
      "AI triage and patient management platform for remote clinics across the EU.",
    metrics: [
      { label: "Build time", value: "4 weeks" },
      { label: "Patients", value: "5,000+ served" },
      { label: "Accuracy", value: "98% triage" },
    ],
    tech: ["React", "Python", "OpenAI", "PostgreSQL"],
    color: "text-cyan-500",
    icon: Zap,
  },
  {
    title: "TradeMate",
    subtitle: "Finance MVP",
    description:
      "Commission-free trading MVP for retail investors in the UK market.",
    metrics: [
      { label: "Build time", value: "3 weeks" },
      { label: "Volume", value: "$2M processed" },
      { label: "Signups", value: "800+ in 30 days" },
    ],
    tech: ["Next.js", "Node.js", "Redis", "AWS"],
    color: "text-orange-500",
    icon: DollarSign,
  },
]

export function CaseStudies() {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.7 }}
      id="work"
      className="py-20 lg:py-32"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col lg:flex-row lg:items-center justify-between mb-16 gap-6">
          <div>
            <h2 className="text-4xl lg:text-5xl font-bold tracking-tight text-foreground mb-4">
              Featured Work
            </h2>
            <p className="text-lg text-muted-foreground">
              SaaS products and MVPs we've built for founders worldwide.
            </p>
          </div>
          <motion.a
            href="#contact"
            whileHover={{ scale: 1.03 }}
            whileTap={{ scale: 0.98 }}
            className="inline-flex items-center gap-2 text-primary font-medium hover:text-primary transition-colors"
          >
            View all projects <ArrowRight className="w-4 h-4" />
          </motion.a>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {projects.map((project) => (
            <motion.div
              key={project.title}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
            >
              <Card hover className="h-full group">
                <div className="h-48 overflow-hidden rounded-lg bg-secondary relative group-hover:scale-105 transition-transform duration-500">
                  <div className="absolute inset-0 flex items-center justify-center">
                    <project.icon className="w-12 h-12 text-muted-foreground/40 group-hover:text-muted-foreground transition-colors" />
                  </div>
                </div>
                <CardHeader className="pb-3">
                  <div className="flex items-center gap-2">
                    <span className={`px-2 py-0.5 rounded text-xs font-medium ${project.color} bg-${project.color.replace("text-", "")}/10`}>
                      {project.subtitle}
                    </span>
                  </div>
                  <CardTitle className="text-xl">{project.title}</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <p className="text-sm text-muted-foreground leading-relaxed">
                    {project.description}
                  </p>
                  <div className="space-y-3">
                    {project.metrics.map((m) => (
                      <div key={m.label} className="flex items-center gap-2">
                        <span className="text-xs text-muted-foreground">{m.label}</span>
                        <span className="text-sm font-semibold text-foreground">{m.value}</span>
                      </div>
                    ))}
                  </div>
                  <div className="flex flex-wrap gap-2 pt-2">
                    {project.tech.map((t) => (
                      <span key={t} className="px-2 py-1 rounded bg-border text-xs text-muted-foreground border border-border/30">
                        {t}
                      </span>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </div>
      </div>
    </motion.div>
  )
}