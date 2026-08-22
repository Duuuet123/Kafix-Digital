"use client";

import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { services } from "@/lib/data";

export function Services() {
  return (
    <section id="services" className="py-30">
      <div className="mx-auto max-w-6xl px-8">
        <SectionHeading
          eyebrow="What We Do"
          title="Full-Funnel Growth, Built for Shopify"
          subtitle="From your first ad dollar to your thousandth customer, we manage the systems that turn traffic into revenue."
        />

        <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
          {services.map((service, i) => {
            const Icon = service.icon;
            return (
              <motion.div
                key={service.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: (i % 3) * 0.08 }}
                className="rounded-[20px] border border-secondary/6 bg-card p-8 shadow-sm transition-all duration-300 hover:-translate-y-1.5 hover:border-primary/20 hover:shadow-[0_24px_48px_-18px_rgba(15,23,42,0.18)]"
              >
                <div className="mb-5 flex h-13 w-13 items-center justify-center rounded-[14px] bg-gradient-to-br from-primary/12 to-accent/12 text-primary">
                  <Icon size={24} strokeWidth={1.8} />
                </div>
                <h3 className="mb-2.5 text-[19px] font-bold">{service.title}</h3>
                <p className="mb-4 text-[14.5px] text-muted">
                  {service.description}
                </p>
                <ul className="mb-5 space-y-1.5">
                  {service.benefits.map((benefit) => (
                    <li
                      key={benefit}
                      className="flex items-center gap-2 text-[13.5px] text-secondary"
                    >
                      <span className="h-1.25 w-1.25 flex-shrink-0 rounded-full bg-accent" />
                      {benefit}
                    </li>
                  ))}
                </ul>
                <a
                  href="#book"
                  className="inline-flex items-center gap-1.5 text-sm font-semibold text-primary transition-transform hover:translate-x-0.5"
                >
                  {service.ctaLabel} <ArrowRight size={14} />
                </a>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
