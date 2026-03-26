"use client"

import { motion } from "framer-motion"
import { ArrowRight, BookOpen } from "lucide-react"

interface HeroSectionProps {
  animationPhase: "hero" | "transitioning" | "complete"
}

const show = {
  opacity: 1,
  y: 0,
  filter: "blur(0px)",
}

export function HeroSection({ animationPhase }: HeroSectionProps) {
  const isVisible = animationPhase === "complete"

  return (
    <section className="relative min-h-screen flex items-center justify-center px-6 overflow-hidden">
      <div className="relative z-10 max-w-4xl mx-auto text-center -translate-y-[77px]">

        {/* Badge */}
        <motion.div
          initial={{ opacity: 0, y: -16 }}
          animate={isVisible ? { opacity: 1, y: 0 } : { opacity: 0, y: -16 }}
          transition={{ duration: 0.45, delay: 0.05, ease: [0.21, 0.47, 0.32, 0.98] }}
          className="mb-6"
        >
          <span className="inline-flex items-center gap-2 px-4 py-1.5 border border-primary/20 bg-primary/[0.06] text-xs font-mono text-primary/85 tracking-widest">
            <span className="w-1.5 h-1.5 bg-primary rounded-full animate-pulse" />
            NOW LIVE ON MAINNET
          </span>
        </motion.div>

        {/* Heading */}
        <motion.h1
          initial={{ opacity: 0, y: 48, filter: "blur(12px)" }}
          animate={isVisible ? show : { opacity: 0, y: 48, filter: "blur(12px)" }}
          transition={{ duration: 0.65, delay: 0.1, ease: [0.21, 0.47, 0.32, 0.98] }}
          className="text-5xl md:text-7xl font-bold tracking-tight mb-6 text-balance leading-[1.08]"
        >
          <span className="text-foreground">Deploy. Trade. </span>
          <motion.span
            className="text-primary inline-block"
            style={{ textShadow: "0 0 40px rgba(0,255,136,0.25)" }}
            initial={{ opacity: 0, scale: 0.85, filter: "blur(8px)" }}
            animate={
              isVisible
                ? { opacity: 1, scale: 1, filter: "blur(0px)" }
                : { opacity: 0, scale: 0.85, filter: "blur(8px)" }
            }
            transition={{ duration: 0.55, delay: 0.28, ease: [0.34, 1.56, 0.64, 1] }}
          >
            Boost.
          </motion.span>
        </motion.h1>

        {/* Paragraph */}
        <motion.p
          initial={{ opacity: 0, y: 24 }}
          animate={isVisible ? { opacity: 1, y: 0 } : { opacity: 0, y: 24 }}
          transition={{ duration: 0.55, delay: 0.3, ease: [0.21, 0.47, 0.32, 0.98] }}
          className="text-lg md:text-xl text-muted-foreground mb-10 max-w-xl mx-auto leading-relaxed"
        >
          The ultimate Pump.fun toolkit. Launch tokens, execute trades with Jito bundles, and dominate the curve.
        </motion.p>

        {/* Buttons */}
        <motion.div
          initial={{ opacity: 0, scale: 0.92, y: 16 }}
          animate={isVisible ? { opacity: 1, scale: 1, y: 0 } : { opacity: 0, scale: 0.92, y: 16 }}
          transition={{ type: "spring", stiffness: 380, damping: 26, delay: 0.42 }}
          className="flex flex-col sm:flex-row items-center justify-center gap-4"
        >
          {/* Primary — glass shimmer */}
          <button className="group relative min-w-[190px] overflow-hidden px-7 py-3.5 font-semibold text-sm tracking-wide text-white flex items-center justify-center gap-2.5 active:scale-[0.97] transition-all duration-200 border border-white/20 hover:border-white/38 bg-gradient-to-b from-white/[0.09] to-white/[0.03] hover:from-white/[0.13] hover:to-white/[0.06] shadow-[inset_0_1px_0_rgba(255,255,255,0.10),0_1px_16px_rgba(0,0,0,0.4)] cursor-pointer">
            <span className="pointer-events-none absolute inset-0 -skew-x-12 -translate-x-full group-hover:translate-x-[220%] transition-transform duration-700 ease-in-out bg-gradient-to-r from-transparent via-white/[0.13] to-transparent" />
            <span className="relative z-10 flex items-center gap-2.5">
              Start Building
              <ArrowRight className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-1" />
            </span>
          </button>

          {/* Secondary — ghost */}
          <button className="group min-w-[190px] px-7 py-3.5 bg-transparent border border-white/[0.11] text-white/50 font-semibold text-sm tracking-wide flex items-center justify-center gap-2.5 transition-all duration-200 active:scale-[0.97] hover:border-white/22 hover:text-white/80 hover:bg-white/[0.035] cursor-pointer">
            <BookOpen className="w-4 h-4" />
            View Docs
          </button>
        </motion.div>

        {/* Stats with dividers */}
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={isVisible ? { opacity: 1, y: 0 } : { opacity: 0, y: 12 }}
          transition={{ duration: 0.6, delay: 0.62, ease: "easeOut" }}
          className="mt-14 flex items-center justify-center max-w-sm mx-auto"
        >
          {[
            { value: "50K+", label: "Tokens Launched" },
            { value: "99.9%", label: "Uptime" },
            { value: "<10ms", label: "Latency" },
          ].map((stat, i) => (
            <motion.div
              key={stat.label}
              className="flex-1 text-center relative"
              initial={{ opacity: 0, y: 8 }}
              animate={isVisible ? { opacity: 1, y: 0 } : { opacity: 0, y: 8 }}
              transition={{ duration: 0.4, delay: 0.65 + i * 0.08, ease: "easeOut" }}
            >
              {i > 0 && (
                <div className="absolute left-0 top-1/2 -translate-y-1/2 h-8 w-px bg-white/[0.08]" />
              )}
              <div className="text-xl md:text-2xl font-bold font-mono text-primary" style={{ textShadow: "0 0 20px rgba(0,255,136,0.2)" }}>
                {stat.value}
              </div>
              <div className="text-[10px] text-muted-foreground mt-1 tracking-wide uppercase">{stat.label}</div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  )
}
