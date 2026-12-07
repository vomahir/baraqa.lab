"use client";

import Cal, { getCalApi } from "@calcom/embed-react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { useEffect } from "react";
import { Button } from "./Button";
import {
  isTierId,
  parseAddons,
  selectionMessage,
  describeSelection,
} from "@/lib/packages";
import { CAL_LINK, mailLink, whatsappLink } from "@/lib/site";

const BRAND = "#1E3B32";

function CalEmbed({ notes }: { notes: string }) {
  useEffect(() => {
    (async () => {
      const cal = await getCalApi();
      cal("ui", {
        theme: "light",
        layout: "month_view",
        hideEventTypeDetails: false,
        cssVarsPerTheme: {
          light: { "cal-brand": BRAND },
          dark: { "cal-brand": BRAND },
        },
      });
    })();
  }, []);

  return (
    <Cal
      calLink={CAL_LINK}
      style={{ width: "100%", minHeight: 640, overflow: "hidden" }}
      config={{
        layout: "month_view",
        theme: "light",
        ...(notes ? { notes } : {}),
      }}
    />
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
          <span className="opacity-75">Your selection</span>
          <span className="font-medium">{summary}</span>
          <Link
            href="/services"
            className="hit [--hit-x:10px] [--hit-y:12px] underline underline-offset-4 opacity-75 hover:opacity-100"
          >
            Change
          </Link>
        </p>
      )}

      {CAL_LINK ? (
        <>
          <div
            data-native-cursor
            className="overflow-hidden rounded-2xl border border-green/15 bg-white"
          >
            <CalEmbed notes={notes} />
          </div>
          <div className="hairline mt-12 flex flex-col gap-5 border-t pt-8 sm:flex-row sm:items-center sm:justify-between">
            <p className="text-sm opacity-75">
              Prefer to message us instead? We&apos;ll pick it up from there.
            </p>
            <div className="flex flex-wrap gap-3">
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
          <p className="mx-auto mt-4 max-w-md leading-relaxed opacity-75">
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
