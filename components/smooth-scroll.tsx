"use client"

import { useEffect } from "react"
import { ReactLenis } from "lenis/react"

import { usePrefersReducedMotion } from "@/hooks/use-prefers-reduced-motion"

function ScrollClassToggle() {
  useEffect(() => {
    let timeoutId: ReturnType<typeof setTimeout>

    const onWheel = () => {
      document.documentElement.classList.add("is-scrolling")
      clearTimeout(timeoutId)
      timeoutId = setTimeout(() => {
        document.documentElement.classList.remove("is-scrolling")
      }, 200)
    }

    window.addEventListener("wheel", onWheel, { passive: true })
    return () => {
      window.removeEventListener("wheel", onWheel)
      clearTimeout(timeoutId)
    }
  }, [])

  return null
}

export function SmoothScroll({ children }: { children: React.ReactNode }) {
  const reduceMotion = usePrefersReducedMotion()

  if (reduceMotion) {
    return <>{children}</>
  }

  return (
    <ReactLenis
      root
      options={{
        lerp: 0.1,
        smoothWheel: true,
        syncTouch: false,
        wheelMultiplier: 1,
      }}
    >
      <ScrollClassToggle />
      {children}
    </ReactLenis>
  )
}
