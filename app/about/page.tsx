import type { Metadata } from "next";
import { Button } from "@/components/Button";
import { Reveal } from "@/components/Reveal";
import { pageMetadata } from "@/lib/metadata";

export const metadata: Metadata = pageMetadata({
  title: "About",
  description:
    "baraqa.lab is two friends who love web design and development, and who run online businesses of their own. We help businesses and organisations establish their presence online.",
  path: "/about",
});

export default function AboutPage() {
  return (
    <div className="mx-auto max-w-5xl px-6 pb-8 pt-36 sm:pt-44">
      <h1 className="max-w-3xl text-[clamp(2.4rem,7vw,5rem)] font-medium leading-[1.02] tracking-tight">
        Two friends who like making websites
        <span className="text-orange">.</span>
      </h1>

      <div className="mt-16 grid gap-12 lg:grid-cols-[1fr_1.3fr]">
        <Reveal>
          <p className="text-sm uppercase tracking-widest opacity-75">
            About baraqa.lab
          </p>
        </Reveal>
        <Reveal delay={0.08}>
          <div className="space-y-6 text-lg leading-relaxed">
            <p>
              We&apos;re two friends who are passionate about web design and
              development. We&apos;ve run, and still run, several online
              businesses of our own, with good reach and a real presence, so we
              know what a website has to do day to day.
            </p>
            <p className="opacity-80">
              We don&apos;t just want to sell you a service. We want to help you
              establish your presence online, and to be with you throughout the
              journey, not only until launch day.
            </p>
            <p className="opacity-80">
              Version Originale is one example: a clothing brand we built from
              Bangladesh. We work from here with clients in the UAE, the UK and
              the USA, and we work with businesses and organisations of all
              kinds.
            </p>
          </div>
        </Reveal>
      </div>

      <section className="hairline mt-24 flex flex-col items-start justify-between gap-6 border-t pt-12 sm:flex-row sm:items-center">
        <p className="max-w-md text-2xl font-medium leading-snug tracking-tight">
          Tell us about your business
          <span className="text-orange">.</span>
        </p>
        <div className="flex flex-wrap gap-3">
          <Button href="/book">Book free consultation</Button>
          <Button href="/work" variant="outline">
            See our work
          </Button>
        </div>
      </section>
    </div>
  );
}
