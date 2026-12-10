"use client"

import { useState } from "react"
import { motion } from "framer-motion"
import { ArrowRight, Mail, Users, Clock, CheckCircle } from "lucide-react"
import { MagneticButton } from "@/components/ui/button"
import { cn } from "@/components/ui/utils"

export function CTA() {
  const [submitting, setSubmitting] = useState(false)
  const [submitted, setSubmitted] = useState(false)
  const [errors, setErrors] = useState<Record<string, string>>({})

  const validate = (formData: FormData) => {
    const newErrors: Record<string, string> = {}
    const name = formData.get("name") as string
    const email = formData.get("email") as string
    const projectType = formData.get("project_type") as string
    const budget = formData.get("budget") as string
    const brief = formData.get("brief") as string

    if (!name.trim()) newErrors.name = "Name is required"
    if (!email.trim()) newErrors.email = "Email is required"
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) newErrors.email = "Invalid email"
    if (!projectType) newErrors.projectType = "Please select a project type"
    if (!budget) newErrors.budget = "Please select a budget range"
    if (!brief.trim()) newErrors.brief = "Please tell us about your project"

    setErrors(newErrors)
    return Object.keys(newErrors).length === 0
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    const formData = new FormData(e.currentTarget as HTMLFormElement)
    if (!validate(formData)) return

    setSubmitting(true)
    setTimeout(() => {
      setSubmitting(false)
      setSubmitted(true)
    }, 1500)
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.7 }}
      id="contact"
      className="py-20 lg:py-32"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="relative rounded-2xl overflow-hidden bg-gradient-to-br from-primary to-indigo-600">
          <div className="absolute inset-0 bg-black/10" />
          <div className="relative z-10 p-8 lg:p-12">
            <div className="grid lg:grid-cols-2 gap-12 items-center">
              <div className="space-y-6">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-xl bg-white/20 flex items-center justify-center backdrop-blur-sm">
                    <Rocket className="w-5 h-5 text-white" />
                  </div>
                  <h2 className="text-3xl lg:text-4xl font-bold text-white">
                    Ready to Build Your MVP?
                  </h2>
                </div>
                <p className="text-white/90 text-lg leading-relaxed">
                  Book a free 15-minute discovery call. We'll review your idea,
                  suggest the right stack, and give you a clear roadmap — no obligation.
                </p>
                <div className="space-y-3">
                  <div className="flex items-center gap-3 text-white/90">
                    <Clock className="w-4 h-4" />
                    <span className="text-sm">15-minute discovery call</span>
                  </div>
                  <div className="flex items-center gap-3 text-white/90">
                    <Users className="w-4 h-4" />
                    <span className="text-sm">US, UK & EU founders</span>
                  </div>
                  <div className="flex items-center gap-3 text-white/90">
                    <Mail className="w-4 h-4" />
                    <span className="text-sm">Reply within 24 hours</span>
                  </div>
                </div>
                <MagneticButton
                  variant="default"
                  size="lg"
                  className="bg-white text-primary w-full lg:w-auto hover:bg-primary/90 text-primary-foreground"
                >
                  Book a Discovery Call <ArrowRight className="w-4 h-4" />
                </MagneticButton>
              </div>
              <div className="bg-white/5 backdrop-blur-md border border-white/10 rounded-2xl p-6">
                <div className="space-y-4">
                  {submitted ? (
                    <motion.div
                      initial={{ opacity: 0, scale: 0.95 }}
                      animate={{ opacity: 1, scale: 1 }}
                      className="text-center py-8"
                    >
                      <div className="w-12 h-12 rounded-full bg-green-100 flex items-center justify-center text-green-600 mx-auto mb-4">
                        <CheckCircle className="w-6 h-6" />
                      </div>
                      <h3 className="text-xl font-bold text-white">Request Sent!</h3>
                      <p className="text-white/90 text-sm">We'll reach out within 24 hours to schedule your call.</p>
                    </motion.div>
                  ) : (
                    <form onSubmit={handleSubmit} className="space-y-4">
                      <div className="grid grid-cols-2 gap-4">
                        <div className="space-y-2">
                          <label className="text-xs font-medium text-white/80 uppercase tracking-wider">
                            Full Name
                          </label>
                          <input
                            name="name"
                            type="text"
                            placeholder="Sarah Chen"
                            className={cn(
                              "w-full px-4 py-3 rounded-lg bg-white/10 border border-white/20 text-white placeholder-white/50 focus:outline-none focus:ring-2 focus:ring-white transition-all",
                              errors.name && "border-red-500"
                            )}
                          />
                          {errors.name && (
                            <p className="text-xs text-red-400">{errors.name}</p>
                          )}
                        </div>
                        <div className="space-y-2">
                          <label className="text-xs font-medium text-white/80 uppercase tracking-wider">
                            Email
                          </label>
                          <input
                            name="email"
                            type="email"
                            placeholder="sarah@company.com"
                            className={cn(
                              "w-full px-4 py-3 rounded-lg bg-white/10 border border-white/20 text-white placeholder-white/50 focus:outline-none focus:ring-2 focus:ring-white transition-all",
                              errors.email && "border-red-500"
                            )}
                          />
                          {errors.email && (
                            <p className="text-xs text-red-400">{errors.email}</p>
                          )}
                        </div>
                      </div>
                      <div className="space-y-2">
                        <label className="text-xs font-medium text-white/80 uppercase tracking-wider">
                          Project Type
                        </label>
                        <select
                          name="project_type"
                          className={cn(
                            "w-full px-4 py-3 rounded-lg bg-white/10 border border-white/20 text-white focus:outline-none focus:ring-2 focus:ring-white transition-all",
                            errors.projectType && "border-red-500"
                          )}
                        >
                          <option value="">Select a project type</option>
                          <option value="mvp">Rapid MVP Development</option>
                          <option value="saas">Full-Stack SaaS</option>
                          <option value="ai">AI Integration</option>
                          <option value="design">UI/UX Design</option>
                        </select>
                        {errors.projectType && (
                          <p className="text-xs text-red-400">{errors.projectType}</p>
                        )}
                      </div>
                      <div className="space-y-2">
                        <label className="text-xs font-medium text-white/80 uppercase tracking-wider">
                          Budget Range
                        </label>
                        <select
                          name="budget"
                          className={cn(
                            "w-full px-4 py-3 rounded-lg bg-white/10 border border-white/20 text-white focus:outline-none focus:ring-2 focus:ring-white transition-all",
                            errors.budget && "border-red-500"
                          )}
                        >
                          <option value="">Select budget range</option>
                          <option value="under-10k">Under $10k</option>
                          <option value="10k-25k">$10k–$25k</option>
                          <option value="25k-50k">$25k–$50k</option>
                          <option value="50k-plus">$50k+</option>
                        </select>
                        {errors.budget && (
                          <p className="text-xs text-red-400">{errors.budget}</p>
                        )}
                      </div>
                      <div className="space-y-2">
                        <label className="text-xs font-medium text-white/80 uppercase tracking-wider">
                          Project Brief
                        </label>
                        <textarea
                          name="brief"
                          rows={4}
                          placeholder="Tell us about your product idea..."
                          className={cn(
                            "w-full px-4 py-3 rounded-lg bg-white/10 border border-white/20 text-white placeholder-white/50 focus:outline-none focus:ring-2 focus:ring-white transition-all",
                            errors.brief && "border-red-500"
                          )}
                        />
                        {errors.brief && (
                          <p className="text-xs text-red-400">{errors.brief}</p>
                        )}
                      </div>
                      <button
                        type="submit"
                        disabled={submitting}
                        className={cn(
                          "w-full py-4 px-6 rounded-xl font-semibold transition-all flex items-center justify-center gap-2",
                          submitting
                            ? "bg-white/50 cursor-not-allowed"
                            : "bg-primary text-white hover:bg-primary/90"
                        )}
                      >
                        {submitting ? (
                          <motion.div animate={{ rotate: [0, 360] }} className="w-4 h-4 border-2 border-white border-t-transparent rounded-full">
                          </motion.div>
                        ) : (
                          <>
                            Send Request <ArrowRight className="w-4 h-4" />
                          </>
                        )}
                      </button>
                    </form>
                  )}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </motion.div>
  )
}