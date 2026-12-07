"use client";

import Link from "next/link";
import { useInView } from "motion/react";
import { useRef, useState } from "react";
import {
  ADDONS,
  TIERS,
  describeSelection,
  selectionMessage,
  selectionQuery,
  type AddonId,
  type TierId,
} from "@/lib/packages";
import { mailLink, whatsappLink } from "@/lib/site";

function Dot({ on, className = "" }: { on: boolean; className?: string }) {
  return (
    <span
      aria-hidden
      className={`relative flex h-5 w-5 shrink-0 items-center justify-center rounded-full border border-green/60 transition-colors duration-300 ease-out peer-focus-visible:outline peer-focus-visible:outline-2 peer-focus-visible:outline-offset-2 peer-focus-visible:outline-green ${className}`}
    >
      <span
        className={`h-2.5 w-2.5 rounded-full bg-orange transition-transform duration-300 ease-out ${
          on ? "scale-100" : "scale-0"
        }`}
      />
    </span>
  );
}

export function PackageBuilder() {
  const [tier, setTier] = useState<TierId | null>(null);
  const [ticked, setTicked] = useState<AddonId[]>([]);

  const current = TIERS.find((t) => t.id === tier);

  // Mobile bar: shown while the builder is on screen, unless the full panel
  // (which has its own button) is already visible.
  const wrap = useRef<HTMLDivElement>(null);
  const panel = useRef<HTMLElement>(null);
  const wrapInView = useInView(wrap);
  const panelInView = useInView(panel);
  const showBar = wrapInView && !panelInView;

  const chooseTier = (id: TierId) => {
    const next = TIERS.find((t) => t.id === id)!;
    // Keep extras the visitor added themselves; swap the tier's own inclusions.
    const old = current?.includes ?? [];
    const extras = ticked.filter((a) => !old.includes(a));
    setTier(id);
    setTicked(Array.from(new Set([...next.includes, ...extras])));
  };

  const toggle = (id: AddonId) =>
    setTicked((t) => (t.includes(id) ? t.filter((x) => x !== id) : [...t, id]));

  const included = current?.includes ?? [];
  const chosen = ADDONS.filter((a) => ticked.includes(a.id));
  const message = selectionMessage(tier, ticked);
  const summary = describeSelection(tier, ticked);
  const query = selectionQuery(tier, ticked);

  const intro = "Hi baraqa.lab, I'd like to book a free consultation.";
  const waText = message ? `${intro} ${message}` : intro;
  const mailBody = `${intro}${message ? `\n\n${message}` : ""}\n\nName:\nBusiness:\nWebsite (if any):\n`;

  return (
    <div
      ref={wrap}
      className="rounded-[2rem] bg-[linear-gradient(135deg,#dfe4d8_0%,#e6e1cf_100%)] p-4 sm:p-8 lg:p-10"
    >
      <div className="grid gap-10 lg:grid-cols-[1.35fr_1fr] lg:items-start">
        <div className="space-y-12">
          <fieldset>
            <legend className="mb-1 text-sm uppercase tracking-widest opacity-75">
              1 · Choose a starting point
            </legend>
            <ul className="hairline mt-4 border-t border-green/20">
              {TIERS.map((t) => (
                <li key={t.id} className="border-b border-green/20">
                  <label className="flex cursor-pointer items-start gap-4 py-5">
                    <input
                      type="radio"
                      name="tier"
                      value={t.id}
                      checked={tier === t.id}
                      onChange={() => chooseTier(t.id)}
                      className="peer sr-only"
                    />
                    <Dot on={tier === t.id} className="mt-1" />
                    <span>
                      <span className="block text-xl font-medium tracking-tight">
                        {t.name}
                      </span>
                      <span className="mt-1 block max-w-md text-sm leading-relaxed opacity-75">
                        {t.blurb}
                      </span>
                    </span>
                  </label>
                </li>
              ))}
            </ul>
          </fieldset>

          <fieldset>
            <legend className="mb-1 text-sm uppercase tracking-widest opacity-75">
              2 · Add anything else
            </legend>
            <p className="mt-2 text-sm opacity-75">
              Add-ons work with any starting point. Ticked items are included.
            </p>
            <ul className="mt-4 border-t border-green/20 sm:columns-2 sm:gap-x-10">
              {ADDONS.map((a) => {
                const on = ticked.includes(a.id);
                return (
                  <li
                    key={a.id}
                    className="break-inside-avoid border-b border-green/20"
                  >
                    <label className="flex cursor-pointer items-center gap-3 py-4">
                      <input
                        type="checkbox"
                        checked={on}
                        onChange={() => toggle(a.id)}
                        className="peer sr-only"
                      />
                      <Dot on={on} />
                      <span className="text-[15px]">{a.label}</span>
                      {included.includes(a.id) && on && (
                        <span className="ml-auto text-xs opacity-75">
                          in {current?.name}
                        </span>
                      )}
                    </label>
                  </li>
                );
              })}
            </ul>
          </fieldset>
        </div>

        {/* Summary: one of the few glass surfaces on the site. */}
        <aside
          ref={panel}
          aria-label="Package summary"
          aria-live="polite"
          className="glass rounded-3xl p-6 shadow-[0_20px_50px_-24px_rgba(30,59,50,0.4)] sm:p-7 lg:sticky lg:top-28"
        >
          <p className="text-xs uppercase tracking-widest opacity-75">
            Your package
          </p>
          <h3 className="mt-3 text-3xl font-medium tracking-tight">
            {current ? current.name : "Not chosen yet"}
            <span className="text-orange">.</span>
          </h3>
          <p className="mt-2 text-sm leading-relaxed opacity-75">
            {current
              ? current.blurb
              : "Pick a starting point, then add what you need."}
          </p>

          <div className="hairline mt-6 border-t pt-5">
            <p className="mb-3 text-xs uppercase tracking-widest opacity-75">
              {chosen.length ? "Includes" : "Add-ons"}
            </p>
            {chosen.length ? (
              <ul className="space-y-2 text-sm">
                {chosen.map((a) => (
                  <li key={a.id} className="flex items-baseline gap-2">
                    <span
                      aria-hidden
                      className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-orange"
                    />
                    <span>
                      {a.label}
                      {current && !included.includes(a.id) && (
                        <span className="ml-2 text-xs opacity-75">added</span>
                      )}
                    </span>
                  </li>
                ))}
              </ul>
            ) : (
              <p className="text-sm opacity-75">None selected.</p>
            )}
          </div>

          <div className="mt-7 space-y-3">
            <Link
              href={`/book${query}`}
              className="hit [--hit-x:4px] [--hit-y:3px] flex w-full items-center justify-center rounded-full bg-green px-6 py-3.5 text-sm font-medium text-cream transition-opacity duration-300 hover:opacity-85"
            >
              Book your free consultation
            </Link>
            <div className="grid grid-cols-2 gap-3">
              <a
                href={whatsappLink(waText)}
                target="_blank"
                rel="noopener noreferrer"
                className="hit [--hit-x:4px] [--hit-y:3px] flex items-center justify-center rounded-full border border-green/30 px-4 py-3 text-sm transition-colors duration-300 hover:bg-green hover:text-cream"
              >
                WhatsApp
              </a>
              <a
                href={mailLink("Free consultation enquiry", mailBody)}
                className="hit [--hit-x:4px] [--hit-y:3px] flex items-center justify-center rounded-full border border-green/30 px-4 py-3 text-sm transition-colors duration-300 hover:bg-green hover:text-cream"
              >
                Email
              </a>
            </div>
            <p className="text-center text-xs leading-relaxed opacity-75">
              {summary
                ? "Your selection travels with you to the booking page."
                : "You can also book without choosing anything."}
            </p>
          </div>
        </aside>
      </div>

      {/* Compact summary for small screens. Solid, not glass: glass is kept to three surfaces. */}
      <div
        aria-hidden={!showBar}
        inert={!showBar}
        className={`fixed inset-x-0 bottom-0 z-30 border-t border-green/15 bg-cream px-3 py-2.5 transition-transform duration-300 ease-out lg:hidden ${
          showBar ? "translate-y-0" : "translate-y-full"
        }`}
      >
        <div className="mx-auto flex max-w-md items-center justify-between gap-3">
          <p className="min-w-0 text-xs leading-tight">
            <span className="block truncate text-sm font-medium">
              {current ? current.name : "No starting point yet"}
            </span>
            <span className="opacity-75">
              {ticked.length} add-on{ticked.length === 1 ? "" : "s"}
            </span>
          </p>
          <Link
            href={`/book${query}`}
            className="hit [--hit-x:6px] [--hit-y:6px] shrink-0 rounded-full bg-green px-4 py-2.5 text-[13px] font-medium text-cream"
          >
            Book your free consultation
          </Link>
        </div>
      </div>
    </div>
  );
}
