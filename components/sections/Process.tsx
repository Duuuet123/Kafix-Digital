"use client";

import { motion } from "framer-motion";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { processSteps } from "@/lib/data";

export function Process() {
  return (
    <section id="process" className="py-30">
      <div className="mx-auto max-w-6xl px-8">
        <SectionHeading
          eyebrow="How We Work"
          title="A Proven System, Not a Guessing Game"
          subtitle="Every engagement follows the same disciplined process — built to reduce risk and accelerate results."
        />

        <div className="relative grid grid-cols-1 gap-5 md:grid-cols-6">
          <div className="absolute top-6.5 right-0 left-0 hidden h-px bg-gradient-to-r from-primary/30 to-accent/30 md:block" />

          {processSteps.map((step, i) => (
            <motion.div
              key={step.number}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: i * 0.07 }}
              className="relative"
            >
              <div className="relative z-10 mb-4 flex h-13 w-13 items-center justify-center rounded-full border border-secondary/8 bg-card font-display text-[15px] font-extrabold text-primary shadow-[0_4px_12px_rgba(15,23,42,0.06)]">
                {step.number}
              </div>
              <h3 className="mb-1.5 text-[15.5px] font-bold">{step.title}</h3>
              <p className="text-[13px] text-muted">{step.description}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
