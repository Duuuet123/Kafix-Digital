"use client";

import { Fragment } from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { growthStory } from "@/lib/data";

export function GrowthStory() {
  return (
    <section className="relative overflow-hidden bg-gradient-to-b from-bg to-blue-50 py-22 pb-24">
      <div className="pointer-events-none absolute -top-65 -right-45 h-[600px] w-[600px] rounded-full bg-[radial-gradient(circle,rgba(20,184,166,0.18),transparent_70%)] blur-3xl" />

      <div className="relative z-10 mx-auto max-w-6xl px-8">
        <SectionHeading
          eyebrow="Featured Result"
          eyebrowClassName="text-accent"
          title={growthStory.headline}
          subtitle={growthStory.subheadline}
          className="max-w-2xl"
        />

        {/* Stat row */}
        <div className="mx-auto mb-14 grid max-w-3xl grid-cols-2 gap-4 md:grid-cols-4">
          {growthStory.stats.map((stat, i) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: i * 0.08 }}
              className="rounded-2xl border border-white/80 bg-white/70 p-5 text-center backdrop-blur-md"
            >
              <div className="font-display text-[26px] font-extrabold text-primary">
                {stat.value}
              </div>
              <div className="mt-1 text-[12.5px] text-muted">{stat.label}</div>
            </motion.div>
          ))}
        </div>

        {/* Month cards */}
        <div className="mx-auto flex max-w-5xl flex-col items-stretch gap-3.5 md:flex-row md:items-center">
          {growthStory.months.map((month, i) => (
            <Fragment key={month.label}>
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.15 }}
                className={`flex-1 overflow-hidden rounded-[18px] border bg-white shadow-[0_10px_30px_-12px_rgba(15,23,42,0.12)] transition-transform ${
                  i === growthStory.months.length - 1
                    ? "border-2 border-accent shadow-[0_16px_40px_-14px_rgba(20,184,166,0.3)] md:scale-[1.04]"
                    : "border-secondary/7"
                }`}
              >
                <div className="flex items-center justify-between border-b border-secondary/6 px-5 py-4">
                  <span className="text-[14.5px] font-bold text-secondary">
                    {month.label}
                  </span>
                  <span className="font-display text-base font-extrabold text-primary">
                    {month.sales}
                  </span>
                </div>
                <div className="relative aspect-[700/387] w-full">
                  <Image
                    src={month.image}
                    alt={month.imageAlt}
                    fill
                    className="object-cover object-top"
                    sizes="(max-width: 768px) 100vw, 33vw"
                  />
                </div>
              </motion.div>

              {i < growthStory.connectors.length && (
                <div className="flex flex-shrink-0 flex-col items-center text-[13.5px] font-bold text-accent">
                  <span className="mb-0.5 text-xl leading-none">&rarr;</span>
                  <span>{growthStory.connectors[i]}</span>
                </div>
              )}
            </Fragment>
          ))}
        </div>
      </div>
    </section>
  );
}
