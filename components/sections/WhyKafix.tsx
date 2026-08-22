"use client";

import { motion } from "framer-motion";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { whyKafix } from "@/lib/data";

export function WhyKafix() {
  return (
    <section className="px-5">
      <div className="rounded-[32px] bg-secondary py-25">
        <div className="mx-auto max-w-6xl px-8">
          <SectionHeading
            eyebrow="Why Brands Choose Kafix"
            title="Growth, Without the Guesswork"
            subtitle="We treat your ad spend like an investment — because that's exactly what it is."
            light
          />

          <div className="grid grid-cols-1 gap-px overflow-hidden rounded-[20px] bg-white/8 md:grid-cols-3">
            {whyKafix.map((card, i) => {
              const Icon = card.icon;
              return (
                <motion.div
                  key={card.title}
                  initial={{ opacity: 0, y: 16 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.4, delay: (i % 3) * 0.08 }}
                  className="bg-white/3 px-8 py-9"
                >
                  <div className="mb-5 flex h-13 w-13 items-center justify-center rounded-[14px] bg-accent/15 text-accent">
                    <Icon size={24} strokeWidth={1.8} />
                  </div>
                  <h3 className="mb-2 text-[17px] font-bold text-white">
                    {card.title}
                  </h3>
                  <p className="text-sm text-white/55">{card.description}</p>
                </motion.div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
