import { createFileRoute, Link } from "@tanstack/react-router";
import { PageHero } from "@/components/site-chrome";
import { Reveal, TiltCard, Magnetic, Parallax, CountUp } from "@/components/reveal";
import { RibbonMarquee, StickySplit, BackToTop, WordReveal } from "@/components/effects";

export const Route = createFileRoute("/services")({
  component: ServicesPage,
  head: () => ({
    meta: [
      { title: "Services — Spacecodetech" },
      { name: "description", content: "Brand identity, digital & web, packaging, and motion — the full weave of Spacecodetech's studio services." },
      { property: "og:title", content: "Services — Spacecodetech" },
      { property: "og:description", content: "The full weave of our studio services." },
      { property: "og:url", content: "/services" },
    ],
    links: [{ rel: "canonical", href: "/services" }],
  }),
});

const THREADS = [
  {
    no: "01",
    kicker: "Thread — Brand Identity",
    title: "Visual story systems.",
    body: "Logo, brand kit, stationery, and guidelines. A cohesive visual language for founders who want to be remembered.",
    items: ["Logo Systems", "Brand Guidelines", "Stationery", "Typography Systems", "Color Systems", "Unlimited Revisions"],
    price: "from $69",
  },
  {
    no: "02",
    kicker: "Thread — Digital & Web",
    title: "Online presence, engineered.",
    body: "Sites, storefronts, and product interfaces that carry your identity into every pixel a customer touches.",
    items: ["Website Design", "Web Development", "E-Commerce", "Landing Pages", "CMS Integration", "Performance"],
    price: "from $499",
  },
  {
    no: "03",
    kicker: "Thread — Packaging & Print",
    title: "Tactile experiences.",
    body: "Packaging, print collateral, and unboxing rituals your customers will screenshot, share, and remember.",
    items: ["Packaging Design", "Print Collateral", "Editorial", "Mockups", "Production Ready", "Vendor Liaison"],
    price: "from $199",
  },
  {
    no: "04",
    kicker: "Thread — Motion & Content",
    title: "Brand in motion.",
    body: "Reels, product videos, and micro-animations that give your brand a heartbeat across every channel.",
    items: ["Motion Reels", "Product Videos", "Micro-Animations", "Social Cutdowns", "Storyboarding", "Sound Design"],
    price: "from $299",
  },
];

const BUNDLES = [
  { name: "Seed", price: "$499", body: "Logo + core identity for founders launching their first brand.", items: ["Primary logo", "3 color palette", "Type system", "Basic guidelines"] },
  { name: "Studio", price: "$1,499", body: "Full identity + website starter for growing brands.", items: ["Full identity system", "Brand book", "One-page website", "Stationery pack"], featured: true },
  { name: "Legacy", price: "$3,999", body: "Complete brand + digital + packaging launch weave.", items: ["Complete identity", "Multi-page website", "Packaging system", "12-month aftercare"] },
];

const INDUSTRIES = [
  "Beauty & Skincare", "Fashion", "Food & Beverage", "Hospitality", "Fintech",
  "SaaS", "Wellness", "Real Estate", "Education", "Non-Profit", "Events", "Agencies",
];

const DELIVERY = [
  { no: "01", title: "Scoped in a day", body: "You send the brief, we return a scoped weave with fixed pricing and dates within 24 hours." },
  { no: "02", title: "Designed in sprints", body: "Work lands in visible weekly milestones, so nothing disappears into a black box." },
  { no: "03", title: "Revised without limits", body: "Every thread includes unlimited revision rounds inside the agreed direction." },
  { no: "04", title: "Handed over cleanly", body: "Source files, guidelines, and a walkthrough recording — yours to keep forever." },
];

const FAQS = [
  ["How fast can you start?", "Most threads begin within 48 hours of the brief being approved."],
  ["Do you work with early founders?", "Yes — the Seed bundle exists precisely for a first, careful launch."],
  ["Who owns the final files?", "You do. Full ownership and source files transfer on final delivery."],
  ["Can I mix threads?", "Always. Most clients weave two or three threads into one engagement."],
];

function ServicesPage() {
  return (
    <>
      <PageHero
        kicker="What we weave"
        title={<>Four <em className="text-gold-gradient not-italic">threads.</em> One loom.</>}
        intro="Every project starts with the same loom — a considered process — and finishes with the thread you need most."
      />

      <section className="py-14 px-6 border-b border-border/50">
        <div className="max-w-5xl mx-auto grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
          {[
            { v: 5000, s: "+", l: "Projects woven" },
            { v: 82, s: "", l: "Countries served" },
            { v: 24, s: "h", l: "Brief turnaround" },
            { v: 49, s: "", l: "Average rating", fmt: true },
          ].map((s, i) => (
            <Reveal key={s.l} delay={i * 90} variant="blur">
              <div className="font-serif italic text-4xl md:text-5xl text-gold-gradient">
                {s.fmt ? <>4.9</> : <><CountUp to={s.v} />{s.s}</>}
              </div>
              <div className="mt-2 text-[0.65rem] tracking-[0.25em] uppercase text-muted-foreground">{s.l}</div>
            </Reveal>
          ))}
        </div>
      </section>

      <section className="py-20 px-6">
        <div className="max-w-6xl mx-auto grid md:grid-cols-2 gap-6">
          {THREADS.map((t, i) => (
            <Reveal key={t.no} delay={i * 110} variant={i % 2 === 0 ? "left" : "right"}>
              <TiltCard className="h-full">
                <article className="group h-full rounded-3xl border border-border bg-card/40 backdrop-blur-sm p-10 flex flex-col justify-between card-lift hover:card-lift-hover">
                  <div>
                    <div className="flex items-start justify-between mb-6">
                      <p className="text-xs tracking-[0.3em] uppercase text-gold-deep">{t.kicker}</p>
                      <span className="text-5xl font-serif italic text-border transition-colors duration-500 group-hover:text-gold/40">
                        {t.no}
                      </span>
                    </div>
                    <h2 className="font-serif italic text-4xl mb-4">{t.title}</h2>
                    <p className="text-muted-foreground leading-relaxed mb-6">{t.body}</p>
                    <ul className="grid grid-cols-2 gap-2 mb-8">
                      {t.items.map((item) => (
                        <li key={item} className="flex items-center gap-2 text-sm text-foreground/80">
                          <span className="w-1 h-1 rounded-full bg-gold transition-transform duration-300 group-hover:scale-150" />
                          {item}
                        </li>
                      ))}
                    </ul>
                  </div>
                  <div className="flex items-center justify-between pt-6 border-t border-border">
                    <div>
                      <div className="text-xs uppercase tracking-widest text-muted-foreground">Starting at</div>
                      <div className="font-serif italic text-2xl text-gold">{t.price}</div>
                    </div>
                    <Magnetic>
                      <Link to="/contact" className="btn-ghost-gold hover:bg-gold/10">Get quote ↗</Link>
                    </Magnetic>
                  </div>
                  <span className="mt-6 block h-px w-0 bg-gradient-to-r from-gold-deep via-gold to-transparent transition-all duration-700 group-hover:w-full" />
                </article>
              </TiltCard>
            </Reveal>
          ))}
        </div>
      </section>

      <RibbonMarquee
        items={["Identity", "Web & Product", "Packaging", "Motion", "Art Direction", "Brand Strategy"]}
      />

      <section className="py-20 px-6">
        <div className="max-w-5xl mx-auto text-center">
          <Reveal variant="blur">
            <p className="text-xs tracking-[0.3em] uppercase text-gold-deep mb-4">Industries served</p>
            <h2 className="font-serif italic text-4xl md:text-5xl">Woven across every shelf.</h2>
          </Reveal>
          <div className="mt-10 flex flex-wrap justify-center gap-3">
            {INDUSTRIES.map((ind, i) => (
              <Reveal key={ind} delay={i * 45} variant="scale">
                <span className="inline-block rounded-full border border-border px-5 py-2 text-sm text-muted-foreground transition-all duration-300 hover:border-gold/60 hover:text-gold">
                  {ind}
                </span>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="relative py-32 px-6 bg-muted/20 border-y border-border overflow-hidden">
        <Parallax speed={0.12} className="pointer-events-none absolute inset-0">
          <div aria-hidden className="absolute left-1/2 top-1/3 -translate-x-1/2 h-[50vh] w-[50vh] rounded-full bg-gold/[0.06] blur-3xl animate-pulse-glow" />
        </Parallax>
        <div className="relative max-w-6xl mx-auto">
          <Reveal className="text-center mb-16" variant="blur">
            <p className="text-xs tracking-[0.3em] uppercase text-gold-deep mb-4">Bundles</p>
            <h2 className="font-serif italic text-5xl">Woven launch packages.</h2>
          </Reveal>
          <div className="grid md:grid-cols-3 gap-6">
            {BUNDLES.map((b, i) => (
              <Reveal key={b.name} delay={i * 130} variant="up" className="h-full">
                <div
                  className={`h-full rounded-2xl p-10 flex flex-col card-lift hover:card-lift-hover ${
                    b.featured
                      ? "border-2 border-gold/60 bg-gradient-to-b from-gold/10 to-transparent md:-translate-y-3"
                      : "border border-border bg-background"
                  }`}
                >
                  {b.featured && (
                    <div className="text-[0.6rem] tracking-[0.3em] uppercase text-gold mb-4">Most Chosen</div>
                  )}
                  <h3 className="font-serif italic text-3xl">{b.name}</h3>
                  <div className="font-serif italic text-5xl text-gold-gradient mt-4">{b.price}</div>
                  <p className="text-sm text-muted-foreground mt-4 mb-8">{b.body}</p>
                  <ul className="space-y-2 mb-8">
                    {b.items.map((item) => (
                      <li key={item} className="flex items-center gap-2 text-sm">
                        <span className="text-gold">✦</span>
                        {item}
                      </li>
                    ))}
                  </ul>
                  <Magnetic className="mt-auto">
                    <Link
                      to="/contact"
                      className={b.featured ? "btn-gold hover:btn-gold-hover" : "btn-ghost-gold hover:bg-gold/10"}
                    >
                      Choose {b.name}
                    </Link>
                  </Magnetic>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <StickySplit
        eyebrow="How delivery works"
        title="No black boxes, only looms."
        blurb="Every engagement runs on the same rhythm so you always know what is being woven, when it lands, and what it costs."
        panels={DELIVERY}
      />

      <section className="py-24 px-6 border-t border-border">
        <div className="max-w-4xl mx-auto">
          <Reveal className="text-center mb-12" variant="blur">
            <p className="text-xs tracking-[0.3em] uppercase text-gold-deep mb-4">Questions</p>
            <h2 className="font-serif italic text-4xl md:text-5xl">Before you brief us.</h2>
          </Reveal>
          <div className="divide-y divide-border border-y border-border">
            {FAQS.map(([q, a], i) => (
              <Reveal key={q} delay={i * 90}>
                <details className="group py-6">
                  <summary className="flex cursor-pointer list-none items-center justify-between gap-6 font-serif italic text-2xl">
                    {q}
                    <span className="text-gold transition-transform duration-300 group-open:rotate-45">+</span>
                  </summary>
                  <p className="mt-4 text-muted-foreground leading-relaxed">{a}</p>
                </details>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="py-24 px-6">
        <div className="max-w-3xl mx-auto text-center">
          <Reveal variant="blur">
            <h2 className="font-serif italic text-4xl md:text-5xl">Not sure which thread?</h2>
          </Reveal>
          <WordReveal
            text="Tell us the shape of your brand and we will recommend the right weave, the right pace, and the right budget."
            className="mt-6 leading-relaxed"
          />
          <div className="mt-8">
            <Magnetic>
              <Link to="/contact" className="btn-gold hover:btn-gold-hover">Talk to a strategist</Link>
            </Magnetic>
          </div>
        </div>
      </section>

      <BackToTop />
    </>
  );
}
