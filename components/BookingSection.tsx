"use client";

import Cal, { getCalApi } from "@calcom/embed-react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { Button } from "./Button";
import {
  isTierId,
  parseAddons,
  selectionMessage,
  describeSelection,
} from "@/lib/packages";
import { CAL_LINK, mailLink, whatsappLink } from "@/lib/site";

/**
 * Cal.com theme variables for the light theme (Cal exposes these as --cal-*).
 * Cream surfaces, deep green text and brand, soft sage borders. Tune here.
 */
const CAL_LIGHT_VARS: Record<string, string> = {
  "cal-bg": "#F3EEE5",
  "cal-bg-emphasis": "#E3DED1",
  "cal-bg-subtle": "#E9E4D8",
  "cal-bg-muted": "#EEE9DD",
  "cal-bg-inverted": "#1E3B32",
  "cal-text": "#1E3B32",
  "cal-text-emphasis": "#1E3B32",
  "cal-text-subtle": "#3F5A4F",
  "cal-text-muted": "#4D675C",
  "cal-border": "#CAD3C2",
  "cal-border-emphasis": "#A7B5A6",
  "cal-border-subtle": "#D9DECF",
  "cal-border-muted": "#E2E5D8",
  "cal-brand": "#1E3B32",
  "cal-brand-emphasis": "#2D5245",
  "cal-brand-text": "#F3EEE5",
  "cal-brand-subtle": "#C6D1C5",
};

/**
 * The booking frame. Its size is stable for the whole visit:
 *  - fixed width (the calendar + time-slot column, max 100% on small screens);
 *  - a min-height equal to the tallest typical state, applied by CSS;
 *  - Cal's size events may only GROW the box (min-height is ratcheted up, never
 *    lowered), so moving between calendar, time slot, form and back never shrinks
 *    or jumps it. Shorter states sit inside it (centred on desktop, top on phones);
 *  - a quiet skeleton of the same size shows until Cal reports ready, then the
 *    embed fades in.
 *
 * Measured states (iframe height): desktop calendar 570, form 588; phone
 * calendar 703, form 538, calendar with a day's time slots ~1670 (Cal lists them all).
 */
function CalEmbed({ notes }: { notes: string }) {
  const box = useRef<HTMLDivElement>(null);
  const tallest = useRef(0);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    let alive = true;
    const show = () => {
      if (alive) setReady(true);
    };
    // Never leave the skeleton up forever if a ready event is missed.
    const fallback = window.setTimeout(show, 8000);

    // Grow-only: ratchet min-height up to the box's current height.
    const grow = () => {
      requestAnimationFrame(() => {
        const el = box.current;
        if (!el) return;
        const h = el.offsetHeight;
        if (h > tallest.current) {
          tallest.current = h;
          el.style.minHeight = `${h}px`;
        }
      });
    };

    (async () => {
      const cal = await getCalApi();
      cal("ui", {
        theme: "light",
        layout: "month_view",
        hideEventTypeDetails: true,
        cssVarsPerTheme: {
          light: CAL_LIGHT_VARS,
          // We always request the light theme; dark mirrors it so nothing flips.
          dark: CAL_LIGHT_VARS,
        },
      });
      cal("on", { action: "linkReady", callback: show });
      cal("on", { action: "__iframeReady", callback: show });
      cal("on", { action: "__dimensionChanged", callback: grow });
    })();

    return () => {
      alive = false;
      window.clearTimeout(fallback);
    };
  }, []);

  return (
    <div
      ref={box}
      data-native-cursor
      /* Two-column calendar is 720px wide and Cal centres it in the iframe; below
         ~770px Cal stacks instead. So: iframe 776px (28px sides, 28px top) from 826px
         up, and an even 16px frame below that. */
      className="relative mx-auto flex min-h-[740px] w-full max-w-[778px] min-[640px]:min-h-[1050px] flex-col justify-start overflow-hidden rounded-2xl border border-[#CAD3C2] p-4 min-[826px]:min-h-[620px] min-[826px]:justify-center min-[826px]:px-0 min-[826px]:pb-0 min-[826px]:pt-7"
    >
      {/* Calm placeholder of the same size while Cal loads. */}
      <div
        aria-hidden
        className={`pointer-events-none absolute inset-0 flex items-center justify-center transition-opacity duration-500 ease-out ${
          ready ? "opacity-0" : "opacity-100"
        }`}
      >
        <span className="h-2.5 w-2.5 animate-pulse rounded-full bg-orange/80" />
      </div>
      <div
        className={`w-full transition-opacity duration-500 ease-out ${
          ready ? "opacity-100" : "opacity-0"
        }`}
      >
        <Cal
          calLink={CAL_LINK}
          style={{ width: "100%", overflow: "hidden" }}
          config={{
            layout: "month_view",
            theme: "light",
            ...(notes ? { notes } : {}),
          }}
        />
      </div>
    </div>
  );
}

export function BookingSection() {
  const params = useSearchParams();
  const tierParam = params.get("tier");
  const tier = isTierId(tierParam) ? tierParam : null;
  const addons = parseAddons(params.get("addons"));

  const notes = selectionMessage(tier, addons);
  const summary = describeSelection(tier, addons);

  const intro = "Hi baraqa.lab, I'd like to book a free consultation.";
  const waText = notes ? `${intro} ${notes}` : intro;
  const mailBody = `${intro}${notes ? `\n\n${notes}` : ""}\n\nName:\nBusiness:\nWebsite (if any):\n`;
  const wa = whatsappLink(waText);
  const mail = mailLink("Free consultation enquiry", mailBody);

  return (
    <>
      {summary && (
        <p className="mb-5 flex flex-wrap items-baseline gap-x-3 gap-y-1 text-sm">
          <span className="opacity-80">Your selection</span>
          <span className="font-medium">{summary}</span>
          <Link
            href="/services"
            className="hit [--hit-x:10px] [--hit-y:12px] underline underline-offset-4 opacity-80 hover:opacity-100"
          >
            Change
          </Link>
        </p>
      )}

      {CAL_LINK ? (
        <>
          <p className="mb-3 text-sm opacity-80">
            30 minutes · Google Meet · times shown in your time zone
          </p>
          <CalEmbed notes={notes} />
          <div className="hairline mx-auto mt-12 flex w-full max-w-[778px] flex-col items-center gap-5 border-t pt-8 text-center">
            <p className="text-sm opacity-80">
              Prefer to message us instead? We&apos;ll pick it up from there.
            </p>
            <div className="flex flex-wrap justify-center gap-3">
              <Button href={wa} variant="outline" external>
                WhatsApp
              </Button>
              <Button href={mail} variant="outline" external>
                Email
              </Button>
            </div>
          </div>
        </>
      ) : (
        <div className="rounded-3xl bg-sage px-6 py-14 text-center sm:px-12 sm:py-20">
          <h2 className="text-2xl font-medium tracking-tight sm:text-3xl">
            Booking calendar coming soon
            <span className="text-orange">.</span>
          </h2>
          <p className="mx-auto mt-4 max-w-md leading-relaxed opacity-80">
            Our online calendar isn&apos;t live yet. Message us and we&apos;ll
            find a time that suits you.
          </p>
          <div className="mt-8 flex flex-wrap justify-center gap-3">
            <Button href={wa} external>
              WhatsApp us
            </Button>
            <Button href={mail} variant="outline" external>
              Email us
            </Button>
          </div>
        </div>
      )}
    </>
  );
}
