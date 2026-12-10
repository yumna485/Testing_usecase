"use client"

import { useState } from "react"
import { motion, AnimatePresence } from "framer-motion"
import { Quote, Users, Shield, Globe, Clock } from "lucide-react"
import { Card, CardContent } from "@/components/ui/card"
import { cn } from "@/components/ui/utils"

const testimonials = [
  {
    name: "Sarah Chen",
    role: "Founder, InvoiceFlow",
    location: "San Francisco, US",
    quote: "WebPredictors built our MVP in just 3 weeks. We went from concept to $15k MRR in 60 days.",
    avatar: "SC",
  },
  {
    name: "James Wilson",
    role: "CTO, HealthSync",
    location: "London, UK",
    quote: "The AI triage system they built is incredible. 98% accuracy and our patients love it.",
    avatar: "JW",
  },
  {
    name: "Elena Rossi",
    role: "Founder, TradeMate",
    location: "Berlin, EU",
    quote: "Working across timezones was seamless. They shipped on time, every time.",
    avatar: "ER",
  },
]

const faqs = [
  {
    q: "Do we retain IP ownership of the code?",
    a: "Yes. 100%. You own all code, designs, and IP we build for you.",
  },
  {
    q: "How do you handle timezone differences?",
    a: "Our team works across US, UK, and EU timezones with overlapping hours for meetings.",
  },
  {
    q: "What's your typical tech stack?",
    a: "Next.js, React, Node.js, PostgreSQL, Tailwind CSS, and Vercel.",
  },
]

export function TestimonialsFAQ() {
  const [openIndex, setOpenIndex] = useState<number | null>(0)

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.7 }}
      id="faq"
      className="py-20 lg:py-32"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-16">
          {/* Testimonials */}
          <div className="space-y-8">
            <h2 className="text-3xl lg:text-4xl font-bold tracking-tight text-foreground mb-6">
              Trusted by Founders Worldwide
            </h2>
            <div className="space-y-6">
              {testimonials.map((t) => (
                <motion.div
                  key={t.name}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6 }}
                  className="flex gap-4"
                >
                  <div className="flex-shrink-0 w-10 h-10 rounded-full bg-primary flex items-center justify-center text-primary-foreground font-bold text-sm">
                    {t.avatar}
                  </div>
                  <div>
                    <Quote className="w-5 h-5 text-muted-foreground mb-2" />
                    <p className="text-sm text-muted-foreground leading-relaxed italic">
                      "{t.quote}"
                    </p>
                    <div className="mt-3 flex flex-col gap-1">
                      <span className="text-sm font-semibold text-foreground">{t.name}</span>
                      <span className="text-xs text-muted-foreground">
                        {t.role} · {t.location}
                      </span>
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
          {/* FAQ */}
          <div className="space-y-4">
            <h2 className="text-3xl lg:text-4xl font-bold tracking-tight text-foreground mb-6">
              Frequently Asked Questions
            </h2>
            <div className="space-y-3">
              {faqs.map((faq, idx) => {
                const isOpen = openIndex === idx
                return (
                  <motion.div
                    key={faq.q}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6, delay: idx * 0.05 }}
                    className="rounded-xl border border-border bg-background"
                  >
                    <button
                      onClick={() =>
                        setOpenIndex(openIndex === idx ? null : idx)
                      }
                      className="flex w-full items-center justify-between px-6 py-4 text-left transition-colors hover:bg-muted/50 focus:outline-none"
                    >
                      <span className="text-sm font-medium text-foreground">
                        {faq.q}
                      </span>
                      <motion.span
                        rotate={isOpen ? 180 : 0}
                        className="w-4 h-4 transition-transform text-muted-foreground"
                      >
                        <svg
                          xmlns="http://www.w3.org/2000/svg"
                          fill="none"
                          viewBox="0 0 24 24"
                          strokeWidth={2}
                          stroke="currentColor"
                          className="w-4 h-4"
                        >
                          <path
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            d="M19 9l-7 7-7-7"
                          />
                        </svg>
                      </motion.span>
                    </button>
                    <AnimatePresence>
                      {isOpen && (
                        <motion.div
                          initial={{ height: 0, opacity: 0 }}
                          animate={{ height: "auto", opacity: 1 }}
                          exit={{ height: 0, opacity: 0 }}
                          className="overflow-hidden px-6 py-4 border-t border-border/50"
                        >
                          <p className="text-sm text-muted-foreground leading-relaxed">
                            {faq.a}
                          </p>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </motion.div>
                )
              })}
            </div>
          </div>
        </div>
      </div>
    </motion.div>
  )
}