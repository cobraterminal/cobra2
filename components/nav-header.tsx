"use client"

import { motion } from "framer-motion"

interface NavHeaderProps {
  animationPhase: "hero" | "transitioning" | "complete"
  brandTargetRef: React.RefObject<HTMLDivElement | null>
}

export function NavHeader({ animationPhase, brandTargetRef }: NavHeaderProps) {
  const showHeader = animationPhase === "transitioning" || animationPhase === "complete"

  return (
    <motion.header
      initial={{ opacity: 0 }}
      animate={{ opacity: showHeader ? 1 : 0 }}
      transition={{ duration: 0.25, ease: "easeOut" }}
      className="fixed top-0 left-0 right-0 z-40"
    >
      <div className="max-w-7xl mx-auto px-6 h-16 flex items-center justify-between">
        <div
          ref={brandTargetRef}
          className="h-12 flex items-center shrink-0"
          aria-hidden="true"
        />

        <div className="flex items-center gap-8">
          <nav className="hidden md:flex items-center gap-7">
            {[
              { label: "Features", href: "#features" },
              { label: "Docs", href: "#" },
              { label: "FAQ", href: "#faq" },
            ].map((item) => (
              <a
                key={item.label}
                href={item.href}
                className="text-sm text-white/40 hover:text-white/80 transition-colors duration-200 tracking-wide cursor-pointer"
              >
                {item.label}
              </a>
            ))}
          </nav>
          <motion.button
            whileTap={{ scale: 0.97 }}
            className="group relative overflow-hidden px-5 py-2 font-semibold text-sm tracking-wide text-white flex items-center gap-2 transition-all duration-200 border border-white/18 hover:border-white/35 bg-gradient-to-b from-white/[0.08] to-white/[0.03] hover:from-white/[0.12] hover:to-white/[0.06] shadow-[inset_0_1px_0_rgba(255,255,255,0.09)] cursor-pointer"
          >
            <span className="pointer-events-none absolute inset-0 -skew-x-12 -translate-x-full group-hover:translate-x-[220%] transition-transform duration-700 ease-in-out bg-gradient-to-r from-transparent via-white/[0.12] to-transparent" />
            <span className="relative z-10">Launch App</span>
          </motion.button>
        </div>
      </div>
    </motion.header>
  )
}
