import { createFileRoute, Link } from "@tanstack/react-router";
import { PageHero } from "@/components/site-chrome";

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

function ServicesPage() {
  return (
    <>
      <PageHero
        kicker="What we weave"
        title={<>Four <em className="text-gold-gradient not-italic">threads.</em> One loom.</>}
        intro="Every project starts with the same loom — a considered process — and finishes with the thread you need most."
      />

      <section className="py-20 px-6">
        <div className="max-w-6xl mx-auto grid md:grid-cols-2 gap-6">
          {THREADS.map((t) => (
            <article key={t.no} className="rounded-3xl border border-border bg-card/40 backdrop-blur-sm p-10 flex flex-col justify-between">
              <div>
                <div className="flex items-start justify-between mb-6">
                  <p className="text-xs tracking-[0.3em] uppercase text-gold-deep">{t.kicker}</p>
                  <span className="text-5xl font-serif italic text-border">{t.no}</span>
                </div>
                <h2 className="font-serif italic text-4xl mb-4">{t.title}</h2>
                <p className="text-muted-foreground leading-relaxed mb-6">{t.body}</p>
                <ul className="grid grid-cols-2 gap-2 mb-8">
                  {t.items.map((i) => (
                    <li key={i} className="flex items-center gap-2 text-sm text-foreground/80">
                      <span className="w-1 h-1 rounded-full bg-gold" />
                      {i}
                    </li>
                  ))}
                </ul>
              </div>
              <div className="flex items-center justify-between pt-6 border-t border-border">
                <div>
                  <div className="text-xs uppercase tracking-widest text-muted-foreground">Starting at</div>
                  <div className="font-serif italic text-2xl text-gold">{t.price}</div>
                </div>
                <Link to="/contact" className="btn-ghost-gold hover:bg-gold/10">Get quote ↗</Link>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="py-32 px-6 bg-muted/20 border-y border-border">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <p className="text-xs tracking-[0.3em] uppercase text-gold-deep mb-4">Bundles</p>
            <h2 className="font-serif italic text-5xl">Woven launch packages.</h2>
          </div>
          <div className="grid md:grid-cols-3 gap-6">
            {BUNDLES.map((b) => (
              <div
                key={b.name}
                className={`rounded-2xl p-10 flex flex-col ${
                  b.featured
                    ? "border-2 border-gold/60 bg-gradient-to-b from-gold/10 to-transparent"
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
                  {b.items.map((i) => (
                    <li key={i} className="flex items-center gap-2 text-sm">
                      <span className="text-gold">✦</span>
                      {i}
                    </li>
                  ))}
                </ul>
                <Link to="/contact" className={b.featured ? "btn-gold hover:btn-gold-hover mt-auto" : "btn-ghost-gold hover:bg-gold/10 mt-auto"}>
                  Choose {b.name}
                </Link>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-24 px-6">
        <div className="max-w-3xl mx-auto text-center">
          <h2 className="font-serif italic text-4xl md:text-5xl">Not sure which thread?</h2>
          <p className="mt-6 text-muted-foreground">Tell us the shape of your brand. We'll recommend the right weave.</p>
          <div className="mt-8">
            <Link to="/contact" className="btn-gold hover:btn-gold-hover">Talk to a strategist</Link>
          </div>
        </div>
      </section>
    </>
  );
}
