"use client"

import { motion } from "framer-motion"
import { TextRevealBlur } from "./text-reveal-blur"
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion"

const faqs = [
  {
    question: "What is Cobra Terminal?",
    answer:
      "Cobra Terminal is the ultimate Pump.fun toolkit for Solana. Launch tokens instantly with Jito bundles, execute trades with MEV protection, and use professional-grade tools for token deployment, trading, and market making.",
  },
  {
    question: "How is it different from other token tools?",
    answer:
      "We combine Jito bundles for MEV protection, multi-wallet charting, volume generation tools, and sub-10ms execution in one platform. Everything you need to dominate the curve is built-in with priority execution and sniper protection.",
  },
  {
    question: "Is Cobra Terminal free to use?",
    answer:
      "Get started free and scale as you grow. We offer flexible pricing for traders and token launchers. Join thousands of traders using Cobra Terminal on Solana mainnet.",
  },
]

export function FAQSection() {
  return (
    <section id="faq" className="py-24 px-6">
      <div className="max-w-7xl mx-auto">
        <div className="grid md:grid-cols-[1fr_1.4fr] gap-x-16 md:gap-x-24 items-start">

          {/* Left — section marker + heading (matches 01 position) */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
          >
            <div className="flex items-center gap-3 mb-5">
              <span className="text-primary font-mono text-xs tracking-[0.2em] opacity-60">03 //</span>
              <span className="h-px w-12 bg-primary/20" />
            </div>
            <h2 className="text-3xl md:text-4xl font-bold mb-4 leading-tight">
              <TextRevealBlur triggerOnView delay={0.3} className="inline-block">
                Frequently asked<br />questions
              </TextRevealBlur>
            </h2>
            <p className="text-muted-foreground text-base leading-relaxed max-w-xs">
              Everything you need to know about Cobra Terminal.
            </p>
          </motion.div>

          {/* Right — accordion, offset down */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="md:pt-40"
          >
            <Accordion type="single" collapsible className="w-full space-y-2">
              {faqs.map((faq, index) => (
                <AccordionItem
                  key={index}
                  value={`item-${index}`}
                  className="overflow-hidden border border-white/[0.07] hover:border-white/[0.10] bg-white/[0.02] hover:bg-white/[0.03] transition-all duration-200 data-[state=open]:border-l-2 data-[state=open]:border-l-primary/50 data-[state=open]:border-primary/15 data-[state=open]:bg-white/[0.03]"
                >
                  <AccordionTrigger className="px-6 py-5 text-left font-semibold text-sm tracking-tight hover:no-underline hover:text-white/90 text-white/65 [&[data-state=open]]:text-white transition-colors duration-200">
                    {faq.question}
                  </AccordionTrigger>
                  <AccordionContent className="px-6 pb-5 text-white/40 text-sm leading-relaxed">
                    {faq.answer}
                  </AccordionContent>
                </AccordionItem>
              ))}
            </Accordion>
          </motion.div>

        </div>
      </div>
    </section>
  )
}
