import Link from "next/link";
import { Button } from "@/components/Button";
import { GlowBox } from "@/components/GlowBox";
import { ProjectFrame } from "@/components/ProjectFrame";
import { Reveal } from "@/components/Reveal";
import { PROJECTS } from "@/lib/projects";
import { EMAIL, SITE_DESCRIPTION, SITE_NAME, SITE_URL, WHATSAPP_NUMBER } from "@/lib/site";

const organization = {
  "@context": "https://schema.org",
  "@type": "Organization",
  name: SITE_NAME,
  url: SITE_URL,
  logo: `${SITE_URL}/apple-icon`,
  description: SITE_DESCRIPTION,
  email: EMAIL,
  telephone: WHATSAPP_NUMBER,
  areaServed: ["AE", "GB", "US"],
};

const WHAT_WE_DO = [
  {
    n: "01",
    title: "Design",
    body: "Clear layouts and honest typography, shaped around what your business actually does and who you're talking to.",
  },
  {
    n: "02",
    title: "Build",
    body: "Shopify stores and fully coded websites that load quickly and work on every screen.",
  },
  {
    n: "03",
    title: "Set up and support",
    body: "Search, analytics and social set up properly, and someone to call once the site is live.",
  },
];

const offsets = ["lg:mt-0", "lg:mt-20", "lg:mt-8"];

export default function Home() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(organization).replace(/</g, "\\u003c"),
        }}
      />
      {/* Hero */}
      <section className="mx-auto max-w-5xl px-6 pb-20 pt-36 sm:pt-44">
        <p className="mb-6 text-sm opacity-80">
          Web design and development studio · Bangladesh
        </p>
        <h1 className="text-[clamp(2.6rem,9vw,6.75rem)] font-medium leading-[0.98] tracking-tight">
          Websites for businesses of every kind
          <span className="text-orange">.</span>
        </h1>
        <p className="mt-8 max-w-xl text-lg leading-relaxed opacity-80">
          We&apos;re two people who design and build websites for businesses and
          organisations, mainly in the UAE, UK and USA. Shops, makers, charities,
          services: if you need to be found online, we can help.
        </p>
        <div className="mt-10 flex flex-wrap items-center gap-4">
          <Button href="/book">Book free consultation</Button>
          <Button href="/work" variant="outline">
            See our work
          </Button>
        </div>
      </section>

      {/* What we do */}
      <section className="mx-auto max-w-5xl px-6 py-16">
        <Reveal>
          <h2 className="mb-10 text-sm uppercase tracking-widest opacity-80">
            What we do
          </h2>
        </Reveal>
        <ul className="hairline border-t">
          {WHAT_WE_DO.map((item, i) => (
            <li key={item.n} className="hairline border-b">
              <Reveal delay={i * 0.06}>
                <div className="grid gap-3 py-8 sm:grid-cols-[5rem_1fr_1.4fr] sm:items-baseline">
                  <span className="text-sm opacity-80">{item.n}</span>
                  <h3 className="text-2xl font-medium tracking-tight">
                    {item.title}
                  </h3>
                  <p className="leading-relaxed opacity-80">{item.body}</p>
                </div>
              </Reveal>
            </li>
          ))}
        </ul>
      </section>

      {/* Featured work */}
      <section className="mx-auto max-w-6xl px-6 py-16">
        <div className="mb-12 flex items-end justify-between gap-6">
          <Reveal>
            <h2 className="text-3xl font-medium tracking-tight sm:text-4xl">
              Recent work
            </h2>
          </Reveal>
          <Link
            href="/work"
            className="hit [--hit-x:12px] [--hit-y:14px] shrink-0 text-sm underline underline-offset-4 opacity-80 hover:opacity-100"
          >
            All projects
          </Link>
        </div>
        <div className="grid gap-14 lg:grid-cols-3 lg:gap-8">
          {PROJECTS.map((p, i) => (
            <Reveal key={p.slug} delay={i * 0.08} className={offsets[i]}>
              <ProjectFrame
                project={p}
                sizes="(min-width: 1024px) 370px, calc(100vw - 48px)"
              />
              <h3 className="mt-5 text-lg font-medium">{p.title}</h3>
              <p className="mt-1 text-sm leading-relaxed opacity-80">{p.did}</p>
            </Reveal>
          ))}
        </div>
      </section>

      {/* CTA */}
      <section className="mx-auto max-w-6xl px-6 pb-8 pt-16">
        <Reveal>
          <GlowBox className="on-dark rounded-3xl bg-green px-8 py-16 text-cream sm:px-16 sm:py-20">
            <h2 className="max-w-2xl text-[clamp(2rem,5vw,3.5rem)] font-medium leading-tight tracking-tight">
              Book your free consultation
              <span className="text-orange">.</span>
            </h2>
            <p className="mt-5 max-w-lg leading-relaxed opacity-80">
              A short, relaxed call to talk about your business and what a
              website could do for it. No pressure, no obligation.
            </p>
            <div className="mt-9 flex flex-wrap gap-4">
              <Button href="/book" variant="light">
                Pick a time
              </Button>
              <Link
                href="/services"
                className="hit [--hit-x:6px] [--hit-y:2px] inline-flex items-center px-2 py-3 text-sm underline underline-offset-4 opacity-80 hover:opacity-100"
              >
                Build your package first
              </Link>
            </div>
          </GlowBox>
        </Reveal>
      </section>
    </>
  );
}
