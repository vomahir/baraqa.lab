"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { Logo } from "./Logo";
import { NAV_LINKS } from "@/lib/site";

export function Nav() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  return (
    <header className="fixed inset-x-0 top-3 z-40 px-3 sm:top-4 sm:px-6">
      <nav
        aria-label="Main"
        className="glass mx-auto flex max-w-5xl items-center justify-between rounded-full py-2 pl-5 pr-2 shadow-[0_8px_30px_-12px_rgba(30,59,50,0.25)]"
      >
        <Link
          href="/"
          aria-label="baraqa.lab home"
          onClick={() => setOpen(false)}
          className="hit [--hit-x:10px] [--hit-y:10px]"
        >
          <Logo />
        </Link>

        <ul className="hidden items-center gap-8 md:flex">
          {NAV_LINKS.map((l) => (
            <li key={l.href}>
              <Link
                href={l.href}
                aria-current={pathname === l.href ? "page" : undefined}
                className={`hit text-sm transition-opacity duration-300 hover:opacity-100 [--hit-x:12px] [--hit-y:13px] ${
                  pathname === l.href ? "opacity-100" : "opacity-80"
                }`}
              >
                {l.label}
              </Link>
            </li>
          ))}
        </ul>

        <div className="flex items-center gap-1.5">
          <Link
            href="/book"
            className="hit rounded-full bg-green px-4 py-2 text-sm font-medium text-cream transition-opacity duration-300 [--hit-x:3px] [--hit-y:4px] hover:opacity-85"
          >
            <span className="hidden sm:inline">Book free consultation</span>
            <span className="sm:hidden">Book a call</span>
          </Link>
          <button
            type="button"
            aria-expanded={open}
            aria-controls="mobile-menu"
            aria-label={open ? "Close menu" : "Open menu"}
            onClick={() => setOpen((o) => !o)}
            className="hit flex h-9 w-9 items-center justify-center rounded-full [--hit-x:3px] [--hit-y:4px] md:hidden"
          >
            <span className="relative block h-3 w-5">
              <span
                className={`absolute left-0 h-px w-5 bg-green transition-all duration-300 ease-out ${
                  open ? "top-1.5 rotate-45" : "top-0"
                }`}
              />
              <span
                className={`absolute left-0 h-px w-5 bg-green transition-all duration-300 ease-out ${
                  open ? "top-1.5 -rotate-45" : "top-3"
                }`}
              />
            </span>
          </button>
        </div>
      </nav>

      <div
        id="mobile-menu"
        hidden={!open}
        className="glass mx-auto mt-2 max-w-5xl rounded-3xl p-3 md:hidden"
      >
        <ul>
          {NAV_LINKS.map((l) => (
            <li key={l.href}>
              <Link
                href={l.href}
                onClick={() => setOpen(false)}
                aria-current={pathname === l.href ? "page" : undefined}
                className="block rounded-2xl px-4 py-3 text-lg"
              >
                {l.label}
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </header>
  );
}
