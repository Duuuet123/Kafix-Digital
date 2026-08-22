import Link from "next/link";
import { CONTACT_EMAIL } from "@/lib/constants";
import { services } from "@/lib/data";

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="pt-20 pb-8">
      <div className="mx-auto max-w-6xl px-8">
        <div className="mb-15 grid grid-cols-2 gap-10 md:grid-cols-4">
          <div>
            <div className="font-display mb-3 text-xl font-extrabold tracking-tight">
              Kafix<span className="text-primary">.</span>
            </div>
            <p className="max-w-[220px] text-[13.5px] text-muted">
              Helping Shopify Brands Scale Through Performance Marketing.
            </p>
          </div>

          <div>
            <h4 className="mb-4.5 text-[13px] font-bold tracking-wide text-muted uppercase">
              Services
            </h4>
            <ul className="space-y-2.5">
              {services.map((service) => (
                <li key={service.title}>
                  <Link
                    href="#services"
                    className="text-sm text-secondary transition-colors hover:text-primary"
                  >
                    {service.title}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="mb-4.5 text-[13px] font-bold tracking-wide text-muted uppercase">
              Quick Links
            </h4>
            <ul className="space-y-2.5">
              <li>
                <Link href="#services" className="text-sm text-secondary hover:text-primary">
                  Services
                </Link>
              </li>
              <li>
                <Link href="#case-studies" className="text-sm text-secondary hover:text-primary">
                  Case Studies
                </Link>
              </li>
              <li>
                <Link href="#process" className="text-sm text-secondary hover:text-primary">
                  Process
                </Link>
              </li>
              <li>
                <Link href="#faq" className="text-sm text-secondary hover:text-primary">
                  FAQ
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="mb-4.5 text-[13px] font-bold tracking-wide text-muted uppercase">
              Connect
            </h4>
            <ul className="space-y-2.5">
              <li>
                <a
                  href={`mailto:${CONTACT_EMAIL}`}
                  className="text-sm text-secondary hover:text-primary"
                >
                  {CONTACT_EMAIL}
                </a>
              </li>
              <li>
                <Link href="#" className="text-sm text-secondary hover:text-primary">
                  Instagram
                </Link>
              </li>
              <li>
                <Link href="#" className="text-sm text-secondary hover:text-primary">
                  LinkedIn
                </Link>
              </li>
            </ul>
          </div>
        </div>

        <div className="flex flex-wrap items-center justify-between gap-3 border-t border-secondary/8 pt-7 text-[13px] text-muted">
          <div>&copy; {year} Kafix Digital. All rights reserved.</div>
          <div>Privacy Policy &middot; Terms of Service</div>
        </div>
      </div>
    </footer>
  );
}
