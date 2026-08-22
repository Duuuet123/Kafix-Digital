import { SectionHeading } from "@/components/ui/SectionHeading";
import { industries } from "@/lib/data";

export function Industries() {
  return (
    <section className="py-30">
      <div className="mx-auto max-w-6xl px-8">
        <SectionHeading
          eyebrow="Who We Work With"
          title="Built for Shopify Brands Ready to Scale"
        />

        <div className="flex flex-wrap justify-center gap-3.5">
          {industries.map((industry) => (
            <div
              key={industry}
              className="rounded-full border border-secondary/8 bg-card px-6 py-3 text-[14.5px] font-semibold text-secondary transition-all hover:border-primary hover:bg-primary/5 hover:text-primary"
            >
              {industry}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
