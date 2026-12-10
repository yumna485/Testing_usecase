import { Navbar } from "@/components/sections/navbar"
import { Hero } from "@/components/sections/hero"
import { Services } from "@/components/sections/services"
import { CaseStudies } from "@/components/sections/case-studies"
import { Process } from "@/components/sections/process"
import { Engagement } from "@/components/sections/engagement"
import { TestimonialsFAQ } from "@/components/sections/testimonials-faq"
import { CTA } from "@/components/sections/cta"

export default function Home() {
  return (
    <div className="bg-background text-foreground">
      <Navbar />
      <Hero />
      <Services />
      <CaseStudies />
      <Process />
      <Engagement />
      <TestimonialsFAQ />
      <CTA />
    </div>
  )
}