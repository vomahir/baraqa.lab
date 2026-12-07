import type { Metadata } from "next";
import { Button } from "@/components/Button";

export const metadata: Metadata = { title: "Page not found" };

export default function NotFound() {
  return (
    <div className="mx-auto max-w-5xl px-6 pb-8 pt-40 sm:pt-52">
      <p className="mb-6 text-sm opacity-80">404</p>
      <h1 className="max-w-3xl text-[clamp(2.4rem,7vw,5rem)] font-medium leading-[1.02] tracking-tight">
        This page isn&apos;t here
        <span className="text-orange">.</span>
      </h1>
      <p className="mt-6 max-w-md text-lg leading-relaxed opacity-80">
        The link may be old, or the address mistyped. Let&apos;s get you back on
        track.
      </p>
      <div className="mt-10 flex flex-wrap gap-3">
        <Button href="/">Back to home</Button>
        <Button href="/work" variant="outline">
          See our work
        </Button>
      </div>
    </div>
  );
}
