import type { Metadata } from "next";
import { Button } from "@/components/Button";
import { ProjectFrame } from "@/components/ProjectFrame";
import { Reveal } from "@/components/Reveal";
import { PROJECTS } from "@/lib/projects";
import { pageMetadata } from "@/lib/metadata";

export const metadata: Metadata = pageMetadata({
  title: "Work",
  description:
    "Websites we've designed and built for a fashion brand, a garment manufacturer and an NGO: proof that good web design works for any kind of organisation.",
  path: "/work",
});

export default function WorkPage() {
  return (
    <div className="mx-auto max-w-6xl px-6 pb-8 pt-36 sm:pt-44">
      <header className="max-w-3xl">
        <h1 className="text-[clamp(2.4rem,7vw,5rem)] font-medium leading-none tracking-tight">
          Work<span className="text-orange">.</span>
        </h1>
        <p className="mt-6 max-w-xl text-lg leading-relaxed opacity-80">
          A shop, a manufacturer and an NGO: different businesses, different
          needs. Hover over a site to scroll through it.
        </p>
      </header>

      <div className="mt-20 space-y-28">
        {PROJECTS.map((p, i) => (
          <article
            key={p.slug}
            className="grid items-center gap-8 lg:grid-cols-12 lg:gap-14"
          >
            <Reveal
              className={`lg:col-span-7 ${i % 2 ? "lg:order-2" : ""}`}
            >
              <ProjectFrame project={p} priority={i === 0} />
            </Reveal>
            <Reveal
              delay={0.1}
              className={`lg:col-span-5 ${i % 2 ? "lg:order-1" : ""}`}
            >
              <p className="text-sm opacity-80">
                {String(i + 1).padStart(2, "0")} · {p.category}
              </p>
              <h2 className="mt-3 text-3xl font-medium tracking-tight sm:text-4xl">
                {p.title}
              </h2>
              <p className="mt-4 max-w-sm leading-relaxed opacity-80">{p.did}</p>
            </Reveal>
          </article>
        ))}
      </div>

      <section className="hairline mt-28 flex flex-col items-start justify-between gap-6 border-t pt-12 sm:flex-row sm:items-center">
        <p className="max-w-md text-2xl font-medium leading-snug tracking-tight">
          Have something in mind? Let&apos;s talk it through
          <span className="text-orange">.</span>
        </p>
        <Button href="/book">Book free consultation</Button>
      </section>
    </div>
  );
}
