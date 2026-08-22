"use client";

import { motion } from "framer-motion";
import { Button } from "@/components/ui/Button";
import { CALENDLY_URL } from "@/lib/constants";
import { heroStats } from "@/lib/data";

const barHeights = [40, 55, 35, 70, 60, 85, 75, 95];

export function Hero() {
  return (
    <section className="relative overflow-hidden pt-[150px] pb-[120px]">
      {/* Gradient glows */}
      <div className="pointer-events-none absolute -top-45 -right-30 h-[520px] w-[520px] rounded-full bg-[radial-gradient(circle,rgba(37,99,235,0.35),transparent_70%)] blur-3xl" />
      <div className="pointer-events-none absolute -bottom-40 -left-25 h-[420px] w-[420px] rounded-full bg-[radial-gradient(circle,rgba(20,184,166,0.3),transparent_70%)] blur-3xl" />

      <div className="relative z-10 mx-auto max-w-[820px] px-8 text-center">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="font-display text-[13px] font-bold tracking-wide text-primary uppercase"
        >
          Performance Marketing for Shopify Brands
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="font-display mt-5 mb-6 text-[clamp(40px,6vw,68px)] leading-[1.05] font-extrabold tracking-tight"
        >
          Helping Shopify Brands{" "}
          <span className="bg-gradient-to-br from-primary to-accent bg-clip-text text-transparent">
            Scale with Performance Marketing
          </span>
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="mx-auto mb-10 max-w-[620px] text-[19px] text-muted"
        >
          We build high-converting Shopify stores and manage profitable Meta,
          Google, and TikTok advertising campaigns that increase revenue —
          not just traffic.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="mb-6 flex flex-wrap justify-center gap-4"
        >
          <Button href={CALENDLY_URL} external>
            Book Free Strategy Call
          </Button>
          <Button href="#case-studies" variant="ghost">
            View Case Studies
          </Button>
        </motion.div>

        <p className="text-[13.5px] font-medium text-muted">
          No lock-in contracts. No guesswork. Just measurable growth.
        </p>
      </div>

      {/* Dashboard mockup */}
      <motion.div
        initial={{ opacity: 0, y: 32 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7, delay: 0.4 }}
        className="relative z-10 mx-auto mt-16 max-w-[920px] rounded-[24px] border border-white/80 bg-white/70 p-7 shadow-[0_40px_80px_-30px_rgba(15,23,42,0.25)] backdrop-blur-xl"
      >
        <div className="mb-5 flex gap-1.5">
          <span className="h-2.5 w-2.5 rounded-full bg-secondary/15" />
          <span className="h-2.5 w-2.5 rounded-full bg-secondary/15" />
          <span className="h-2.5 w-2.5 rounded-full bg-secondary/15" />
        </div>

        <div className="mb-4 grid grid-cols-3 gap-4">
          {heroStats.map((stat) => (
            <div
              key={stat.label}
              className="rounded-[14px] border border-secondary/6 bg-white p-4.5"
            >
              <div className="text-xs font-semibold tracking-wide text-muted uppercase">
                {stat.label}
              </div>
              <div className="font-display mt-1.5 text-[26px] font-extrabold">
                {stat.value}
              </div>
              <div className="mt-1 text-[12.5px] font-bold text-accent">
                {stat.sub}
              </div>
            </div>
          ))}
        </div>

        <div className="flex h-[120px] items-end gap-2 rounded-[14px] border border-secondary/6 bg-white p-4.5">
          {barHeights.map((h, i) => (
            <div
              key={i}
              className="flex-1 rounded-t-md bg-gradient-to-b from-primary-light to-primary"
              style={{ height: `${h}%` }}
            />
          ))}
        </div>
      </motion.div>
    </section>
  );
}
