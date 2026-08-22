"use client";

import { useState } from "react";
import { Plus } from "lucide-react";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { faqs } from "@/lib/data";
import { cn } from "@/lib/utils";

export function FAQ() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section id="faq" className="py-30">
      <div className="mx-auto max-w-6xl px-8">
        <SectionHeading eyebrow="Frequently Asked Questions" title="Questions, Answered" />

        <div className="mx-auto max-w-[780px]">
          {faqs.map((faq, i) => {
            const isOpen = openIndex === i;
            return (
              <div key={faq.question} className="border-b border-secondary/8 py-5.5">
                <button
                  onClick={() => setOpenIndex(isOpen ? null : i)}
                  className="flex w-full items-center justify-between text-left text-[15.5px] font-semibold"
                  aria-expanded={isOpen}
                >
                  {faq.question}
                  <Plus
                    size={20}
                    className={cn(
                      "flex-shrink-0 text-primary transition-transform duration-200",
                      isOpen && "rotate-45"
                    )}
                  />
                </button>
                {isOpen && (
                  <p className="mt-2.5 max-w-[680px] text-sm text-muted">
                    {faq.answer}
                  </p>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
