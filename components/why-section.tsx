"use client"

import { motion } from "framer-motion"
import { Zap, ShieldCheck, BarChart3, ArrowRight } from "lucide-react"
import { TextRevealBlur } from "./text-reveal-blur"

const benefits = [
  {
    icon: Zap,
    title: "Sub-10ms Execution",
    description: "Direct Solana RPC connections with Jito bundle priority. Your transactions land first, every time.",
  },
  {
    icon: ShieldCheck,
    title: "MEV Protection Built-in",
    description: "Anti-snipe, frontrun defense, and bundle isolation keep your launches clean from block one.",
  },
  {
    icon: BarChart3,
    title: "One Dashboard, All Tools",
    description: "Token deploy, trade, boost, split — no tab switching. Everything you need in a single terminal.",
  },
]

export function WhySection() {
  return (
    <section className="py-24 px-6">
      <div className="max-w-7xl mx-auto">
        <div className="grid md:grid-cols-2 gap-x-16 md:gap-x-24 items-start">

          {/* Left — benefits + CTA, offset down */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.55 }}
            className="space-y-8 md:pt-44"
          >
            {benefits.map((b, i) => (
              <motion.div
                key={b.title}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1, duration: 0.45 }}
                className="flex gap-5 group"
              >
                <div className="w-10 h-10 shrink-0 border border-white/[0.07] group-hover:border-primary/25 flex items-center justify-center bg-white/[0.02] group-hover:bg-primary/[0.05] transition-all duration-300 mt-0.5">
                  <b.icon className="w-4 h-4 text-white/40 group-hover:text-primary transition-colors duration-300" />
                </div>
                <div>
                  <h3 className="text-sm font-semibold text-white/85 mb-1.5">{b.title}</h3>
                  <p className="text-sm text-muted-foreground leading-relaxed">{b.description}</p>
                </div>
              </motion.div>
            ))}

            <motion.div
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              transition={{ delay: 0.4 }}
              className="pt-4"
            >
              <button className="group relative overflow-hidden px-7 py-3 font-semibold text-sm tracking-wide text-white flex items-center gap-2.5 transition-all duration-200 border border-white/18 hover:border-white/35 bg-gradient-to-b from-white/[0.08] to-white/[0.03] hover:from-white/[0.12] hover:to-white/[0.06] shadow-[inset_0_1px_0_rgba(255,255,255,0.09)] cursor-pointer">
                <span className="pointer-events-none absolute inset-0 -skew-x-12 -translate-x-full group-hover:translate-x-[220%] transition-transform duration-700 ease-in-out bg-gradient-to-r from-transparent via-white/[0.12] to-transparent" />
                <span className="relative z-10 flex items-center gap-2.5">
                  Get Started Free
                  <ArrowRight className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-1" />
                </span>
              </button>
            </motion.div>
          </motion.div>

          {/* Right — section marker + heading */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.55, delay: 0.05 }}
            className="flex flex-col items-end text-right"
          >
            <div className="flex items-center gap-3 mb-5">
              <span className="h-px w-12 bg-primary/20" />
              <span className="text-primary font-mono text-xs tracking-[0.2em] opacity-60">// 02</span>
            </div>
            <h2 className="text-3xl md:text-4xl font-bold leading-tight whitespace-nowrap">
              <TextRevealBlur triggerOnView delay={0.3} className="inline-block">
                Built for traders who{" "}
                <span className="text-primary">don't miss.</span>
              </TextRevealBlur>
            </h2>
            <p className="text-muted-foreground text-base mt-5 max-w-sm leading-relaxed">
              Every millisecond matters on Solana. Cobra Terminal gives you the infrastructure to stay ahead of the market — always.
            </p>

            {/* Decorative line */}
            <div className="mt-10 w-full max-w-[200px] border-t border-white/[0.06] pt-6 flex justify-end">
              <span className="text-xs font-mono text-white/20 tracking-[0.2em]">COBRA TERMINAL</span>
            </div>
          </motion.div>

        </div>
      </div>
    </section>
  )
}
