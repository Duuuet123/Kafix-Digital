"use client";

import { useRef } from "react";
import Image from "next/image";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { caseStudies } from "@/lib/data";

export function CaseStudies() {
  const scrollerRef = useRef<HTMLDivElement>(null);

  const scroll = (dir: "prev" | "next") => {
    scrollerRef.current?.scrollBy({
      left: dir === "next" ? 360 : -360,
      behavior: "smooth",
    });
  };

  return (
    <section id="case-studies" className="py-30">
      <div className="mx-auto max-w-6xl px-8">
        <SectionHeading
          eyebrow="Results"
          title="More Campaigns, More Proof"
          subtitle="A closer look at outcomes across lead generation, e-commerce, and messaging campaigns we've managed."
        />

        <div className="relative">
          <button
            aria-label="Previous case study"
            onClick={() => scroll("prev")}
            className="absolute top-1/2 -left-2 z-10 hidden h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full border border-secondary/10 bg-white text-secondary shadow-[0_8px_20px_-6px_rgba(15,23,42,0.2)] transition-all hover:bg-primary hover:text-white md:flex"
          >
            <ChevronLeft size={18} />
          </button>

          <div
            ref={scrollerRef}
            className="no-scrollbar snap-x-mandatory flex gap-6 overflow-x-auto pb-2"
          >
            {caseStudies.map((study) => (
              <div
                key={study.slug}
                className="snap-start flex-shrink-0 basis-[86%] overflow-hidden rounded-[22px] border border-secondary/6 bg-card shadow-sm sm:basis-[340px]"
              >
                <div className="relative h-[220px] w-full bg-slate-100">
                  <Image
                    src={study.image}
                    alt={study.imageAlt}
                    fill
                    className="object-cover object-top"
                    sizes="340px"
                  />
                </div>
                <div className="p-7">
                  <span className="mb-3.5 inline-block rounded-full bg-primary/8 px-3 py-1 text-xs font-bold text-primary">
                    {study.tag}
                  </span>
                  <h3 className="mb-1 text-[19px] font-bold">{study.title}</h3>
                  <p className="mb-5 text-[13.5px] text-muted">
                    {study.description}
                  </p>
                  <div className="grid grid-cols-3 gap-3">
                    {study.metrics.map((metric) => (
                      <div
                        key={metric.label}
                        className="rounded-xl bg-bg p-3 text-center"
                      >
                        <div className="font-display text-lg font-extrabold">
                          {metric.value}
                        </div>
                        <div className="mt-0.5 text-[11px] font-semibold text-muted uppercase">
                          {metric.label}
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            ))}
          </div>

          <button
            aria-label="Next case study"
            onClick={() => scroll("next")}
            className="absolute top-1/2 -right-2 z-10 hidden h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full border border-secondary/10 bg-white text-secondary shadow-[0_8px_20px_-6px_rgba(15,23,42,0.2)] transition-all hover:bg-primary hover:text-white md:flex"
          >
            <ChevronRight size={18} />
          </button>
        </div>
      </div>
    </section>
  );
}
