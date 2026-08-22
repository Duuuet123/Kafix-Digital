import Link from "next/link";
import { cn } from "@/lib/utils";
import type { ReactNode } from "react";

type ButtonProps = {
  href: string;
  children: ReactNode;
  variant?: "primary" | "ghost";
  className?: string;
  external?: boolean;
};

export function Button({
  href,
  children,
  variant = "primary",
  className,
  external = false,
}: ButtonProps) {
  const base =
    "inline-flex items-center gap-2 rounded-xl px-6.5 py-3.5 text-[14.5px] font-semibold transition-all duration-250 ease-out";

  const variants = {
    primary:
      "bg-gradient-to-br from-primary to-primary-dark text-white shadow-[0_8px_24px_-8px_rgba(37,99,235,0.55)] hover:-translate-y-0.5 hover:shadow-[0_14px_32px_-8px_rgba(37,99,235,0.65)]",
    ghost:
      "bg-secondary/3 border border-secondary/10 text-secondary hover:bg-secondary/6 hover:border-secondary/16",
  };

  const linkProps = external
    ? { target: "_blank", rel: "noopener noreferrer" }
    : {};

  return (
    <Link
      href={href}
      className={cn(base, variants[variant], className)}
      {...linkProps}
    >
      {children}
    </Link>
  );
}
