"use client"

import { motion } from "framer-motion"
import { Zap, Layout, Code, Rocket } from "lucide-react"
import { cn } from "@/components/ui/utils"

const steps = [
  {
    number: "01",
    title: "Discovery & Scope",
    description:
      "We define your product vision, user journeys, and technical scope in a focused 1-week discovery sprint.",
    icon: Zap,
    color: "text-primary",
  },
  {
    number: "02",
    title: "Interactive Prototype",
    description:
      "Clickable Figma prototypes you can test with real users before writing a single line of production code.",
    icon: Layout,
    color: "text-cyan-500",
  },
  {
    number: "03",
    title: "Agile Weekly Builds",
    description:
      "2-week sprints with weekly demos. You see progress every Friday and we ship to staging continuously.",
    icon: Code,
    color: "text-orange-500",
  },
  {
    number: "04",
    title: "Launch & Scale",
    description:
      "Production deployment, monitoring setup, and post-launch support to help you grow and scale.",
    icon: Rocket,
    color: "text-purple-500",
  },
]

export function Process() {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.7 }}
      id="process"
      className="py-20 lg:py-32"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl lg:text-5xl font-bold tracking-tight text-foreground mb-4">
            Our 4-Week Sprint Process
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            From discovery to launch, every step is designed for speed and clarity.
          </p>
        </div>

        <div className="relative">
          <div className="hidden lg:block absolute left-1/2 top-0 bottom-0 w-[2px] bg-border -translate-x-1/2" />

          <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
            {steps.map((step, idx) => (
              <motion.div
                key={step.title}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: idx * 0.1 }}
                className="relative"
              >
                <div className="flex flex-col items-center text-center">
                  <div className="relative z-10 w-12 h-12 rounded-full bg-primary text-primary-foreground flex items-center justify-center font-bold text-lg mb-4 shadow-lg shadow-primary/20">
                    {step.number}
                  </div>
                  <step.icon className="w-5 h-5 text-muted-foreground mb-3" />
                  <h3 className="text-lg font-bold text-foreground mb-2">{step.title}</h3>
                  <p className="text-sm text-muted-foreground leading-relaxed max-w-xs">
                    {step.description}
                  </p>
                </div>
                {idx < steps.length - 1 && (
                  <div className="absolute -top-1/2 left-1/2 -translate-x-1/2 w-4 h-4 rounded-full bg-primary translate-y-[-50%]" />
                )}
              </motion.div>
            ))}
          </div>
        </div>

        <div className="mt-16 flex items-center justify-center gap-4 text-muted-foreground text-sm">
          <span className="w-12 h-0.5 bg-primary" />
          <span>Typical timeline: 2–4 weeks from kickoff to launch</span>
          <span className="w-12 h-0.5 bg-primary" />
        </div>
      </div>
    </motion.div>
  )
}