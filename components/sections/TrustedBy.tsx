const brands = ["NORTHFIELD", "LUMORA", "VESTA CO", "ORBIT", "PALM & PINE"];

export function TrustedBy() {
  return (
    <section className="py-15">
      <div className="mx-auto max-w-6xl px-8">
        <p className="mb-9 text-center text-[13px] font-semibold tracking-wide text-muted uppercase">
          Trusted by Shopify brands across the US, Canada, Australia, and the
          UK
        </p>
        <div className="flex flex-wrap items-center justify-center gap-16 opacity-50 grayscale">
          {brands.map((brand) => (
            <div key={brand} className="font-display text-xl font-extrabold">
              {brand}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
