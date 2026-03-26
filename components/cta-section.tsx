"use client"

import { motion } from "framer-motion"
import { ArrowRight } from "lucide-react"

export function CTASection() {
  return (
    <section className="py-20 px-6">
      <div className="max-w-4xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.55 }}
          className="relative border border-white/[0.08] overflow-hidden bg-white/[0.02] px-10 md:px-20 py-16 md:py-20 text-center"
        >
          {/* Radial glow */}
          <div className="absolute -top-32 -right-32 w-96 h-96 bg-primary/6 rounded-full blur-3xl pointer-events-none" />
          <div className="absolute -bottom-24 -left-24 w-72 h-72 bg-primary/4 rounded-full blur-3xl pointer-events-none" />
          {/* Top accent line */}
          <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-primary/35 to-transparent" />

          <div className="relative z-10">
            <motion.h2
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.1, duration: 0.5 }}
              className="text-3xl md:text-5xl font-bold mb-5 text-balance leading-tight"
            >
              Start dominating the curve{" "}
              <span className="text-primary">today</span>
            </motion.h2>

            <motion.p
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.2, duration: 0.45 }}
              className="text-muted-foreground text-lg mb-10 max-w-lg mx-auto leading-relaxed"
            >
              Join thousands of traders using Cobra Terminal to launch, trade, and boost their tokens on Solana.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, scale: 0.96 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: 0.3, type: "spring", stiffness: 350, damping: 28 }}
              className="flex flex-col sm:flex-row items-center justify-center gap-4"
            >
              <button className="group relative min-w-[200px] overflow-hidden px-8 py-3.5 font-semibold text-sm tracking-wide text-white flex items-center justify-center gap-2.5 active:scale-[0.97] transition-all duration-200 border border-white/20 hover:border-white/38 bg-gradient-to-b from-white/[0.09] to-white/[0.03] hover:from-white/[0.13] hover:to-white/[0.06] shadow-[inset_0_1px_0_rgba(255,255,255,0.10)] cursor-pointer">
                <span className="pointer-events-none absolute inset-0 -skew-x-12 -translate-x-full group-hover:translate-x-[220%] transition-transform duration-700 ease-in-out bg-gradient-to-r from-transparent via-white/[0.13] to-transparent" />
                <span className="relative z-10 flex items-center gap-2.5">
                  Get Started Free
                  <ArrowRight className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-1" />
                </span>
              </button>

              <button className="min-w-[200px] px-8 py-3.5 bg-transparent border border-white/[0.09] text-white/45 font-semibold text-sm tracking-wide flex items-center justify-center transition-all duration-200 active:scale-[0.97] hover:border-white/18 hover:text-white/72 hover:bg-white/[0.025] cursor-pointer">
                View Documentation
              </button>
            </motion.div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
