"use client"

import { useEffect, useState } from "react"
import { motion, useMotionValue } from "framer-motion"

import { usePrefersReducedMotion } from "@/hooks/use-prefers-reduced-motion"

function FastCursor() {
  const x = useMotionValue(-100)
  const y = useMotionValue(-100)

  useEffect(() => {
    const onMove = (e: MouseEvent) => {
      x.set(e.clientX)
      y.set(e.clientY)
    }

    window.addEventListener("mousemove", onMove, { passive: true })

    const style = document.createElement("style")
    style.id = "__cobra_cursor_none__"
    style.textContent = "*, *::before, *::after { cursor: none !important; }"
    document.head.appendChild(style)

    return () => {
      window.removeEventListener("mousemove", onMove)
      document.getElementById("__cobra_cursor_none__")?.remove()
    }
  }, [x, y])

  return (
    <motion.div
      style={{
        position: "fixed",
        top: 0,
        left: 0,
        x,
        y,
        translateX: "-50%",
        translateY: "-50%",
        pointerEvents: "none",
        zIndex: 9999,
        willChange: "transform",
      }}
    >
      <svg
        className="size-6 text-primary drop-shadow-[0_0_8px_rgba(0,255,136,0.5)]"
        xmlns="http://www.w3.org/2000/svg"
        viewBox="0 0 40 40"
      >
        <path
          fill="currentColor"
          d="M1.8 4.4 7 36.2c.3 1.8 2.6 2.3 3.6.8l3.9-5.7c1.7-2.5 4.5-4.1 7.5-4.3l6.9-.5c1.8-.1 2.5-2.4 1.1-3.5L5 2.5c-1.4-1.1-3.5 0-3.3 1.9Z"
        />
      </svg>
    </motion.div>
  )
}

export function ConditionalCursor({ children }: { children: React.ReactNode }) {
  const [isFinePointer, setIsFinePointer] = useState(false)
  const reduceMotion = usePrefersReducedMotion()

  useEffect(() => {
    const mq = window.matchMedia("(pointer: fine)")
    setIsFinePointer(mq.matches)
    const handler = () => setIsFinePointer(mq.matches)
    mq.addEventListener("change", handler)
    return () => mq.removeEventListener("change", handler)
  }, [])

  return (
    <>
      {children}
      {isFinePointer && !reduceMotion && <FastCursor />}
    </>
  )
}
