import type { Metadata } from "next";
import { Suspense } from "react";
import { BookingSection } from "@/components/BookingSection";
import { pageMetadata } from "@/lib/metadata";

export const metadata: Metadata = pageMetadata({
  title: "Book a free consultation",
  description:
    "Book a free consultation with baraqa.lab to talk about a website for your business or organisation. It's free, and there's no obligation.",
  path: "/book",
});

export default function BookPage() {
  return (
    <div className="mx-auto max-w-5xl px-4 pb-8 pt-36 sm:px-6 sm:pt-44">
      <header className="max-w-2xl">
        <h1 className="text-[clamp(2.2rem,6vw,4.5rem)] font-medium leading-none tracking-tight">
          Book your free consultation
          <span className="text-orange">.</span>
        </h1>
        <p className="mt-6 leading-relaxed opacity-75">
          It&apos;s free. On the call we&apos;ll hear about your business, talk
          through what you need, and suggest a sensible next step.
        </p>
      </header>
      <div className="mt-12">
        <Suspense
          fallback={
            <div
              className="min-h-[24rem] rounded-3xl bg-sage/60"
              aria-hidden
            />
          }
        >
          <BookingSection />
        </Suspense>
      </div>
    </div>
  );
}
