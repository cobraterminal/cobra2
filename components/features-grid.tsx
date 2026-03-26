"use client"

import { useRef } from "react"
import { motion } from "framer-motion"
import { Rocket, LineChart, TrendingUp, Zap, Shield, Split, ChevronLeft, ChevronRight } from "lucide-react"
import { TextRevealBlur } from "./text-reveal-blur"

const CARD_WIDTH = 280
const GAP = 16
const SCROLL_AMOUNT = CARD_WIDTH + GAP
const VISIBLE_BOXES = 4
const CONTAINER_WIDTH = VISIBLE_BOXES * CARD_WIDTH + (VISIBLE_BOXES - 1) * GAP

const features = [
  {
    icon: Rocket,
    title: "Token Deployer",
    description: "Launch tokens instantly with Jito bundles. MEV protection and priority execution built-in.",
    tags: ["Jito", "Bundles"],
  },
  {
    icon: LineChart,
    title: "Trade Panel",
    description: "Advanced charting with multi-wallet support. Execute precise entries and exits.",
    tags: ["Charts", "Multi-Wallet"],
  },
  {
    icon: TrendingUp,
    title: "Boost Tools",
    description: "Volume generation, holder accumulation, and market maker tools to dominate the curve.",
    tags: ["Volume", "Holders", "Makers"],
  },
  {
    icon: Split,
    title: "SplitNOW",
    description: "Instant token distribution across multiple wallets with single transaction efficiency.",
    tags: ["Distribution"],
  },
  {
    icon: Shield,
    title: "Sniper Guard",
    description: "Anti-snipe protection and frontrun defense for your token launches.",
    tags: ["Protection"],
  },
  {
    icon: Zap,
    title: "Lightning Execution",
    description: "Sub-10ms execution times with direct Solana RPC connections.",
    tags: ["Speed"],
  },
]

export function FeaturesGrid() {
  const scrollRef = useRef<HTMLDivElement>(null)

  const scroll = (direction: "left" | "right") => {
    if (!scrollRef.current) return
    scrollRef.current.scrollBy({
      left: direction === "left" ? -SCROLL_AMOUNT : SCROLL_AMOUNT,
      behavior: "smooth",
    })
  }

  return (
    <section id="features" className="pt-10 pb-20 px-6">
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="mb-16"
        >
          <div className="flex items-center gap-3 mb-5">
            <span className="text-primary font-mono text-xs tracking-[0.2em] opacity-60">01 //</span>
            <span className="h-px w-12 bg-primary/20" />
          </div>
          <h2 className="text-3xl md:text-4xl font-bold mb-4 leading-tight">
            <TextRevealBlur triggerOnView delay={0.3} className="inline-block">
              Everything you need to{" "}
              <span className="text-primary">dominate</span>
            </TextRevealBlur>
          </h2>
          <p className="text-muted-foreground text-lg max-w-xl leading-relaxed">
            <TextRevealBlur triggerOnView delay={0.5} duration={0.8}>
              Professional-grade tools for token deployment, trading, and market making on Solana.
            </TextRevealBlur>
          </p>
        </motion.div>

        <div className="relative -mx-6 px-10">
          {(["left", "right"] as const).map((dir) => (
            <motion.button
              key={dir}
              type="button"
              onClick={() => scroll(dir)}
              aria-label={dir === "left" ? "Previous" : "Next"}
              whileTap={{ scale: 0.93 }}
              className={`absolute ${dir === "left" ? "left-0" : "right-0"} top-1/2 -translate-y-1/2 z-20 w-9 h-9 flex items-center justify-center border border-white/[0.08] hover:border-primary/35 bg-black/40 backdrop-blur-sm hover:text-primary text-white/35 transition-all duration-200 cursor-pointer`}
            >
              {dir === "left" ? <ChevronLeft className="w-4 h-4" /> : <ChevronRight className="w-4 h-4" />}
            </motion.button>
          ))}

          <motion.div
            ref={scrollRef}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={{ hidden: {}, visible: { transition: { staggerChildren: 0.08 } } }}
            className="flex gap-4 overflow-x-auto overflow-y-hidden pb-2 mx-auto [&::-webkit-scrollbar]:hidden [-ms-overflow-style:none] [scrollbar-width:none]"
            style={{ maxWidth: CONTAINER_WIDTH }}
          >
            {features.map((feature) => (
              <motion.div
                key={feature.title}
                variants={{
                  hidden: { opacity: 0, y: 20 },
                  visible: { opacity: 1, y: 0, transition: { duration: 0.45 } },
                }}
                className="group relative w-[280px] h-[280px] shrink-0 flex flex-col p-6 border border-white/[0.07] hover:border-primary/20 bg-white/[0.025] hover:bg-white/[0.038] transition-all duration-300 cursor-default"
              >
                {/* Bottom accent line */}
                <div className="absolute bottom-0 left-6 right-6 h-px bg-gradient-to-r from-transparent via-primary/25 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />

                <div className="relative z-10 flex flex-col flex-1">
                  <div className="w-11 h-11 border border-white/[0.08] group-hover:border-primary/25 flex items-center justify-center mb-5 transition-all duration-300 bg-white/[0.02] group-hover:bg-primary/[0.05]">
                    <feature.icon className="w-5 h-5 text-white/45 group-hover:text-primary transition-colors duration-300" />
                  </div>

                  <h3 className="text-base font-semibold mb-2 tracking-tight">{feature.title}</h3>
                  <p className="text-muted-foreground text-sm leading-relaxed flex-1">{feature.description}</p>

                  <div className="flex flex-wrap gap-1.5 mt-4">
                    {feature.tags.map((tag) => (
                      <span
                        key={tag}
                        className="px-2 py-0.5 border border-white/[0.07] bg-white/[0.02] text-[11px] font-mono text-white/30 group-hover:border-primary/18 group-hover:text-primary/55 transition-all duration-300"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  )
}
