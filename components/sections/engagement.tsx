"use client"

import { motion } from "framer-motion"
import { DollarSign, Users, Bot, ShieldCheck, Clock } from "lucide-react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { cn } from "@/components/ui/utils"

const plans = [
  {
    name: "MVP Sprint",
    price: "$9,500",
    period: "one-time",
    description: "Fixed-price MVP build. Idea to launched product in 2–4 weeks.",
    features: [
      "Figma UI/UX design",
      "Next.js frontend + Node.js API",
      "PostgreSQL database",
      "Stripe payments integration",
      "Deployment on Vercel",
      "2 weeks of post-launch support",
    ],
    cta: "Start MVP Sprint",
    variant: "default" as const,
    highlight: false,
  },
  {
    name: "Dedicated SaaS Team",
    price: "$6,500",
    period: "/month",
    description: "Dedicated full-stack team for ongoing SaaS development and scaling.",
    features: [
      "2 dedicated developers",
      "Weekly sprint planning & demos",
      "CI/CD pipeline & monitoring",
      "Feature roadmap planning",
      "Slack communication channel",
      "Priority bug fixes",
    ],
    cta: "Hire Dedicated Team",
    variant: "primary" as const,
    highlight: true,
  },
  {
    name: "AI Feature Add-on",
    price: "$4,500",
    period: "per feature",
    description: "Add AI capabilities — LLM integration, RAG, or intelligent agents.",
    features: [
      "LLM API integration",
      "Vector database setup",
      "RAG pipeline",
      "Prompt engineering",
      "AI chat interface",
      "Fine-tuning consultation",
    ],
    cta: "Add AI Feature",
    variant: "outline" as const,
    highlight: false,
  },
]

export function Engagement() {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.7 }}
      id="engagement"
      className="py-20 lg:py-32 bg-muted/30"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl lg:text-5xl font-bold tracking-tight text-foreground mb-4">
            Transparent Engagement Models
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Simple, predictable pricing with no hidden fees. Choose the model that fits your stage.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {plans.map((plan) => (
            <motion.div
              key={plan.name}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className={cn(
                "relative rounded-2xl border p-8 transition-all duration-300",
                plan.highlight
                  ? "border-primary ring-1 ring-primary bg-background shadow-lg"
                  : "border-border bg-background"
              )}
            >
              {plan.highlight && (
                <div className="absolute -top-4 left-1/2 -translate-x-1/2 px-3 py-1 bg-primary text-primary-foreground text-xs font-bold rounded-full uppercase tracking-wider">
                  Most Popular
                </div>
              )}
              <CardHeader className="pb-4 border-b border-border/50">
                <CardTitle className="text-2xl font-bold">{plan.name}</CardTitle>
                <div className="flex items-baseline gap-1 mt-2">
                  <span className="text-4xl font-bold text-foreground">{plan.price}</span>
                  <span className="text-muted-foreground">{plan.period}</span>
                </div>
                <p className="text-sm text-muted-foreground mt-3">{plan.description}</p>
              </CardHeader>
              <CardContent className="space-y-3 pt-6">
                {plan.features.map((feature) => (
                  <div key={feature} className="flex items-start gap-3">
                    <ShieldCheck className="w-4 h-4 text-primary mt-0.5 shrink-0" />
                    <span className="text-sm text-foreground">{feature}</span>
                  </div>
                ))}
              </CardContent>
              <div className="mt-8 pt-6 border-t border-border/50">
                <button
                  className={cn(
                    "w-full py-3 px-4 rounded-xl font-semibold transition-all flex items-center justify-center gap-2",
                    plan.variant === "default"
                      ? "bg-primary text-primary-foreground hover:bg-primary/90"
                      : plan.variant === "primary"
                      ? "bg-orange-500 text-white hover:bg-orange-600"
                      : "border border-border hover:bg-accent"
                  )}
                >
                  {plan.cta}
                </button>
              </div>
            </motion.div>
          ))}
        </div>

        <div className="mt-12 flex items-center justify-center gap-2 text-sm text-muted-foreground">
          <Clock className="w-4 h-4" />
          <span>All prices in USD. No hidden fees. Cancel anytime.</span>
        </div>
      </div>
    </motion.div>
  )
}