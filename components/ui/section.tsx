"use client"

import * as React from "react"
import { motion } from "framer-motion"
import { cn } from "@/components/ui/utils"

export interface SectionProps extends React.HTMLAttributes<HTMLDivElement> {
  children: React.ReactNode
  className?: string
  variants?: "fade-up" | "fade-in" | "none"
  delay?: number
}

export const Section = React.forwardRef<HTMLDivElement, SectionProps>(
  ({ children, className, variants = "fade-up", delay = 0, ...props }, ref) => {
    const sectionVariants = {
      "fade-up": {
        initial: { opacity: 0, y: 24 },
        whileInView: {
          opacity: 1,
          y: 0,
          once: true,
          amount: 0.2,
          transition: { duration: 0.7, ease: "easeOut" },
        },
      },
      "fade-in": {
        initial: { opacity: 0 },
        whileInView: {
          opacity: 1,
          once: true,
          amount: 0.2,
          transition: { duration: 0.7, ease: "easeOut" },
        },
      },
      none: {},
    }

    return (
      <motion.div
        ref={ref}
        initial={variants !== "none" ? sectionVariants[variants].initial : undefined}
        whileInView={variants !== "none" ? sectionVariants[variants].whileInView : undefined}
        style={{ transitionDelay: delay }}
        className={cn(className)}
        {...props}
      >
        {children}
      </motion.div>
    )
  }
)
Section.displayName = "Section"

export interface StaggerContainerProps extends React.HTMLAttributes<HTMLDivElement> {
  children: React.ReactNode
  className?: string
  staggerChildren?: number
  delayChildren?: number
}

export const StaggerContainer = React.forwardRef<
  HTMLDivElement,
  StaggerContainerProps
>(({ children, className, staggerChildren = 0.1, delayChildren = 0, ...props }, ref) => {
  return (
    <motion.div
      ref={ref}
      className={cn(className)}
      variants={{
        hidden: { opacity: 0 },
        show: {
          opacity: 1,
          transition: {
            staggerChildren,
            delayChildren,
            duration: 0.5,
          },
        },
      }}
      initial="hidden"
      animate="show"
      {...props}
    >
      {children}
    </motion.div>
  )
})
StaggerContainer.displayName = "StaggerContainer"

export interface StaggerItemProps extends React.HTMLAttributes<HTMLDivElement> {
  children: React.ReactNode
  className?: string
}

export const StaggerItem = React.forwardRef<HTMLDivElement, StaggerItemProps>(
  ({ children, className, ...props }, ref) => {
    return (
      <motion.div
        ref={ref}
        className={cn(className)}
        variants={{
          hidden: { opacity: 0, y: 20 },
          show: { opacity: 1, y: 0, transition: { duration: 0.5 } },
        }}
        initial="hidden"
        animate="show"
        {...props}
      >
        {children}
      </motion.div>
    )
  }
)
StaggerItem.displayName = "StaggerItem"