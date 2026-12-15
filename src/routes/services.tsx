import { createFileRoute, Link } from "@tanstack/react-router";
import { PageHero } from "@/components/site-chrome";
import { Reveal, TiltCard, Magnetic, Parallax } from "@/components/reveal";
import { RibbonMarquee, StickySplit, BackToTop, WordReveal } from "@/components/effects";

export const Route = createFileRoute("/services")({
  component: ServicesPage,
  head: () => ({
    meta: [
      { title: "Service Threads — Spacecodetech Studio" },
      {
        name: "description",
        content:
          "Brand identity, websites & apps, motion, marketing and AI intelligence — five service threads with transparent pricing from $69 and unlimited revisions.",
      },
      { property: "og:title", content: "Service Threads — Spacecodetech Studio" },
      {
        property: "og:description",
        content: "Five service threads, transparent pricing, unlimited revisions.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
      { property: "og:url", content: "/services" },
    ],
    links: [{ rel: "canonical", href: "/services" }],
  }),
});

const THREADS = [
  {
    no: "01",
    name: "Brand Identity",
    tagline: "We craft your visual story",
    body: "Logo systems, brand kits, stationery and full guidelines — a cohesive visual language that speaks before you do.",
    items: ["Logo Systems", "Brand Guidelines", "Naming", "Stationery", "Art Direction", "Unlimited Revisions"],
    price: "from $69",
  },
  {
    no: "02",
    name: "Websites & Apps",
    tagline: "We build your digital home",
    body: "Responsive sites and converting storefronts, engineered to feel as tactile and considered as fine linen.",
    items: ["Responsive Web", "E-commerce", "UX / UI Design", "Design Systems", "CMS", "14-day Delivery"],
    price: "from $599",
  },
  {
    no: "03",
    name: "Motion & Graphics",
    tagline: "We make your brand move",
    body: "Motion graphics, 3D reveals and high-end editing that turn a static identity into a living presence.",
    items: ["Motion Graphics", "3D Modeling", "Social Reels", "Brand Reveals", "Editing", "12–24 hr Turnaround"],
    price: "from $799/mo",
  },
  {
    no: "04",
    name: "Marketing",
    tagline: "We amplify your voice",
    body: "Social strategy, performance marketing and campaigns run by a dedicated team woven into your brand.",
    items: ["Social Strategy", "Email Marketing", "Google Ads", "SEO", "Content", "Dedicated Team"],
    price: "from $249/mo",
  },
  {
    no: "05",
    name: "AI Intelligence",
    tagline: "We decode your market",
    body: "Sentiment analysis, predictive content calendars and live market monitoring — ahead of the curve before it shifts.",
    items: ["Sentiment Analysis", "Market Monitoring", "Predictive Content", "Automation", "Crisis Alerts", "Insights"],
    price: "from $197",
  },
];

const CAPABILITIES = [
  "Logo Design", "Brand Guidelines", "Packaging", "Naming", "Web Design", "E-commerce",
  "UX / UI", "Design Systems", "Motion Graphics", "3D", "Social Media", "Email Marketing",
  "SEO", "Google Ads", "Art Direction", "Copywriting", "Photography Direction", "AI Strategy",
];

const PROCESS = [
  { no: "01", title: "Workshop", body: "We gather the raw fibers of your vision." },
  { no: "02", title: "Design", body: "Threads are spun into a cohesive language." },
  { no: "03", title: "Deliver", body: "Final assets woven with surgical precision." },
  { no: "04", title: "Care", body: "We keep your brand ageing like fine textile." },
];

const BUNDLES = [
  {
    name: "The Spark",
    body: "A single, focused project to ignite your brand.",
    price: "$69",
    unit: "per project",
    items: ["One deliverable track", "2 initial concepts", "Unlimited revisions", "48-hour kickoff", "Source files included"],
  },
  {
    name: "The Weave",
    body: "A complete brand build — identity through launch.",
    price: "$599",
    unit: "starting",
    featured: true,
    items: ["Full identity system", "Responsive website", "Brand guidelines", "Dedicated strategist", "14-day delivery", "Launch support"],
  },
  {
    name: "The Atelier",
    body: "An ongoing partnership that scales with you.",
    price: "$249",
    unit: "per month",
    items: ["Everything in The Weave", "Monthly design hours", "Motion & social assets", "Priority support", "Quarterly strategy"],
  },
];

const FAQS: [string, string][] = [
  ["How fast can you deliver?", "Most design requests and revisions turn around in 12–24 hours. A full identity takes 5–10 days, and a complete website launches in around 14 days."],
  ["Do you really offer unlimited revisions?", "Yes. Inside the agreed direction you can keep refining until the work is right — no revision counters, no surprise invoices."],
  ["What if I only need one thing?", "The Spark exists for exactly that: one focused deliverable, scoped and priced on its own."],
  ["How does pricing work?", "Every thread has a transparent starting price. After your brief we return a fixed quote with dates before any work begins."],
  ["Do you work with my industry?", "We have woven brands across beauty, fashion, food, hospitality, fintech, SaaS, wellness and more."],
  ["What happens after launch?", "You keep source files and guidelines, and aftercare stays open for handover questions and small adjustments."],
];

function ServicesPage() {
  return (
    <>
      <PageHero
        kicker="The Loom Capabilities"
        title={<>Service <em className="text-gold-gradient not-italic">Threads.</em></>}
        intro="We don't sell generic packages. We weave a visual taxonomy tailored to your market — every thread chosen with precision."
      />

      <section className="overflow-x-clip px-4 py-14 sm:px-6 sm:py-20">
        <div className="max-w-6xl mx-auto grid lg:grid-cols-2 gap-6">
          {THREADS.map((t, i) => (
            <Reveal
              key={t.no}
              delay={i * 100}
              variant={i % 2 === 0 ? "left" : "right"}
              className={i === THREADS.length - 1 ? "lg:col-span-2" : undefined}
            >
              <TiltCard className="h-full">
                <article className="group h-full rounded-3xl border border-border bg-card/40 backdrop-blur-sm p-5 sm:p-8 xl:p-10 flex flex-col justify-between card-lift hover:card-lift-hover">
                  <div>
                    <div className="flex items-start justify-between gap-2 mb-6">
                      <div>
                        <p className="text-xs tracking-[0.3em] uppercase text-gold-deep">{t.tagline}</p>
                        <h2 className="font-serif italic text-3xl sm:text-4xl mt-3">{t.name}</h2>
                      </div>
                      <span className="shrink-0 text-3xl sm:text-5xl font-serif italic text-border transition-colors duration-500 group-hover:text-gold/40">
                        {t.no}
                      </span>
                    </div>
                    <p className="text-muted-foreground leading-relaxed mb-6">{t.body}</p>
                    <ul className="grid min-[400px]:grid-cols-2 gap-2 mb-8">
                      {t.items.map((item) => (
                        <li key={item} className="flex items-center gap-2 text-sm text-foreground/80">
                          <span className="w-1 h-1 rounded-full bg-gold transition-transform duration-300 group-hover:scale-150" />
                          {item}
                        </li>
                      ))}
                    </ul>
                  </div>
                  <div className="flex flex-wrap items-center justify-between gap-4 pt-6 border-t border-border">
                    <div>
                      <div className="text-xs uppercase tracking-widest text-muted-foreground">Starting at</div>
                      <div className="font-serif italic text-2xl text-gold">{t.price}</div>
                    </div>
                    <Magnetic>
                      <Link to="/contact" className="btn-ghost-gold min-h-11 hover:bg-gold/10">Start a Brief ↗</Link>
                    </Magnetic>
                  </div>
                  <span className="mt-6 block h-px w-0 bg-gradient-to-r from-gold-deep via-gold to-transparent transition-all duration-700 group-hover:w-full" />
                </article>
              </TiltCard>
            </Reveal>
          ))}
        </div>
      </section>

      <section className="overflow-x-clip pt-8">
        <Reveal variant="blur" className="text-center px-6">
          <p className="text-xs tracking-[0.3em] uppercase text-gold-deep">Everything we can weave for you</p>
        </Reveal>
        <RibbonMarquee items={CAPABILITIES} />
      </section>

      <section className="py-24 px-6">
        <div className="max-w-6xl mx-auto">
          <Reveal className="text-center mb-16" variant="blur">
            <p className="text-xs tracking-[0.3em] uppercase text-gold-deep mb-4">How the weave happens</p>
            <h2 className="font-serif italic text-4xl md:text-5xl">A process, not a gamble.</h2>
          </Reveal>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {PROCESS.map((p, i) => (
              <Reveal key={p.no} delay={i * 110} variant="up" className="h-full">
                <div className="group h-full rounded-2xl border border-border bg-card/30 p-8 text-center card-lift hover:card-lift-hover">
                  <div className="mx-auto grid h-14 w-14 place-items-center rounded-full border border-gold/40 font-serif italic text-xl text-gold transition-colors duration-500 group-hover:bg-gold/10">
                    {p.no}
                  </div>
                  <h3 className="font-serif italic text-2xl mt-6">{p.title}</h3>
                  <p className="mt-3 text-sm text-muted-foreground leading-relaxed">{p.body}</p>
                </div>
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
            <p className="text-xs tracking-[0.3em] uppercase text-gold-deep mb-4">Choose your weave</p>
            <h2 className="font-serif italic text-5xl">Engagements that fit.</h2>
          </Reveal>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 items-stretch">
            {BUNDLES.map((b, i) => (
              <Reveal key={b.name} delay={i * 130} variant="up" className="h-full">
                <div
                  className={`h-full rounded-2xl p-5 sm:p-8 xl:p-10 flex flex-col card-lift hover:card-lift-hover ${
                    b.featured
                      ? "border-2 border-gold/60 bg-gradient-to-b from-gold/10 to-transparent lg:-translate-y-3"
                      : "border border-border bg-background"
                  }`}
                >
                  {b.featured && (
                    <div className="text-[0.6rem] tracking-[0.3em] uppercase text-gold mb-4">✦ Most Popular</div>
                  )}
                  <h3 className="font-serif italic text-3xl">{b.name}</h3>
                  <p className="text-sm text-muted-foreground mt-3">{b.body}</p>
                  <div className="mt-6 flex flex-wrap items-baseline gap-2">
                    <span className="font-serif italic text-5xl text-gold-gradient">{b.price}</span>
                    <span className="text-xs uppercase tracking-[0.2em] text-muted-foreground">{b.unit}</span>
                  </div>
                  <ul className="space-y-2 mt-8 mb-8">
                    {b.items.map((item) => (
                      <li key={item} className="flex items-start gap-2 text-sm">
                        <span className="text-gold leading-6">✦</span>
                        {item}
                      </li>
                    ))}
                  </ul>
                  <Magnetic className="mt-auto">
                    <Link
                      to="/contact"
                      className={b.featured ? "btn-gold hover:btn-gold-hover" : "btn-ghost-gold hover:bg-gold/10"}
                    >
                      Get Started
                    </Link>
                  </Magnetic>
                </div>
              </Reveal>
            ))}
          </div>
          <Reveal>
            <p className="mt-10 text-center text-sm text-muted-foreground">
              All engagements include unlimited revisions, source files and lifelong aftercare.
            </p>
          </Reveal>
        </div>
      </section>

      <StickySplit
        eyebrow="Loose threads"
        title="Questions, answered."
        blurb="Everything you need to know before we begin weaving. Still curious? We reply to every brief within 12 hours."
        panels={FAQS.map(([q, a], i) => ({ no: String(i + 1).padStart(2, "0"), title: q, body: a }))}
      />

      <section className="py-28 px-6 border-t border-border">
        <div className="max-w-3xl mx-auto text-center">
          <Reveal variant="blur">
            <p className="text-xs tracking-[0.3em] uppercase text-gold-deep mb-4">Tie the first knot</p>
            <h2 className="font-serif italic text-4xl md:text-5xl">
              Let's weave the <em className="text-gold-gradient not-italic">right thread</em> for you.
            </h2>
          </Reveal>
          <WordReveal
            text="Tell us the shape of your brand and we will recommend the right weave, the right pace, and the right budget."
            className="mt-6 leading-relaxed"
          />
          <div className="mt-8">
            <Magnetic>
              <Link to="/contact" className="btn-gold hover:btn-gold-hover">Start Your Brief</Link>
            </Magnetic>
          </div>
        </div>
      </section>

      <BackToTop />
    </>
  );
}
