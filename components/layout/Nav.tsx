import Link from "next/link";
import { Button } from "@/components/ui/Button";
import { CALENDLY_URL, NAV_LINKS } from "@/lib/constants";

export function Nav() {
  return (
    <nav className="sticky top-0 z-50 border-b border-secondary/6 bg-bg/70 backdrop-blur-xl">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-8 py-4.5">
        <Link href="/" className="font-display text-xl font-extrabold tracking-tight">
          Kafix<span className="text-primary">.</span>
        </Link>

        <ul className="hidden gap-9 text-sm font-medium text-muted md:flex">
          {NAV_LINKS.map((link) => (
            <li key={link.href}>
              <a href={link.href} className="transition-colors hover:text-secondary">
                {link.label}
              </a>
            </li>
          ))}
        </ul>

        <Button href={CALENDLY_URL} external className="hidden sm:inline-flex">
          Book a Call
        </Button>
      </div>
    </nav>
  );
}
