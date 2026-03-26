"use client"

import Image from "next/image"
import { useRef } from "react"
import { motion, useInView } from "framer-motion"

const techLogos = [
  { name: "Solana",   src: "/logos/solanaLogoMark.svg",        size: 28 },
  { name: "Pump.fun", src: "/logos/pump-fun-seeklogo.svg",     size: 28 },
  { name: "Jito",     src: "/logos/jito.png",                  size: 36 },
  { name: "React",    src: "/logos/react-svgrepo-com.svg",     size: 36 },
  { name: "Helius",   src: "/logos/Helius-Vertical-Logo.svg",  size: 36 },
  { name: "Privy",    src: "/logos/Privy_Brandmark_Black.svg", size: 36 },
  { name: "SplitNOW", src: "/logos/splitnow-logo.png",         size: 36 },
]

export function TechTicker() {
  const ref = useRef<HTMLDivElement>(null)
  const inView = useInView(ref, { amount: 0.2, once: false })

  return (
    <section className="py-12 border-y border-white/[0.05] overflow-hidden">
      <p className="text-center text-[10px] font-mono text-white/20 tracking-[0.3em] uppercase mb-7">
        Powered by
      </p>

      <motion.div
        ref={ref}
        initial={{ opacity: 0 }}
        animate={{ opacity: inView ? 1 : 0 }}
        transition={{ duration: 0.6 }}
        className="relative overflow-hidden"
        style={{
          maskImage: "linear-gradient(to right, transparent, black 10%, black 90%, transparent)",
          WebkitMaskImage: "linear-gradient(to right, transparent, black 10%, black 90%, transparent)",
        }}
      >
        <div className="flex animate-marquee">
          {[...techLogos, ...techLogos].map((tech, index) => (
            <div
              key={`${tech.name}-${index}`}
              className="flex items-center gap-3 px-10 whitespace-nowrap"
            >
              <div className="flex-shrink-0 flex items-center justify-center" style={{ width: tech.size, height: tech.size }}>
                <Image
                  src={tech.src}
                  alt={tech.name}
                  width={tech.size}
                  height={tech.size}
                  className="object-contain w-auto"
                  style={{ maxHeight: tech.size, filter: "brightness(0) invert(1)", opacity: 0.35 }}
                />
              </div>
              <span className="text-[11px] font-mono text-white/30 tracking-wider">
                {tech.name}
              </span>
            </div>
          ))}
        </div>
      </motion.div>
    </section>
  )
}
