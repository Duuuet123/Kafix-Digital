import { Button } from "@/components/ui/Button";
import { CALENDLY_URL } from "@/lib/constants";

export function BookCall() {
  return (
    <section id="book" className="py-30">
      <div className="mx-auto max-w-6xl px-8">
        <div className="relative mx-auto max-w-3xl overflow-hidden rounded-[28px] bg-gradient-to-br from-secondary to-slate-800 px-8 py-16 text-center text-white sm:px-16">
          <div className="pointer-events-none absolute -top-38 -right-25 h-[400px] w-[400px] rounded-full bg-[radial-gradient(circle,rgba(20,184,166,0.25),transparent_70%)] blur-2xl" />

          <div className="relative">
            <div className="font-display text-[13px] font-bold tracking-wide text-accent uppercase">
              Book a Call
            </div>
            <h2 className="font-display mt-3.5 mb-4 text-[clamp(28px,4vw,38px)] font-extrabold">
              Book Your Free Growth Strategy Session
            </h2>
            <p className="mx-auto mb-2.5 max-w-[520px] text-white/65">
              Schedule a complimentary 30-minute consultation to discuss your
              Shopify store, Meta Ads, Google Ads, or growth strategy.
              We&apos;ll identify growth opportunities and provide actionable
              recommendations.
            </p>
            <div className="mt-5 mb-8 text-[13px] font-semibold text-accent">
              No pressure. No obligation.
            </div>

            {/* Desktop: live Calendly embed */}
            <div className="hidden overflow-hidden rounded-xl bg-white sm:block">
              <iframe
                src={CALENDLY_URL}
                width="100%"
                height="700"
                title="Book a free strategy call with Kafix Digital"
                className="block border-0"
              />
            </div>

            {/* Mobile fallback: button that opens Calendly in a new tab */}
            <div className="text-center sm:hidden">
              <p className="mb-4.5 text-[13.5px] text-white/60">
                Tap below to view available times and book your session.
              </p>
              <Button href={CALENDLY_URL} external>
                Book Your Free Call
              </Button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
