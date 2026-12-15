import { createFileRoute, Link } from "@tanstack/react-router";
import { PageHero } from "@/components/site-chrome";

export const Route = createFileRoute("/about")({
  component: AboutPage,
  head: () => ({
    meta: [
      { title: "About — Spacecodetech" },
      { name: "description", content: "A boutique brand & code studio of strategists, designers, and engineers weaving legacy brands for founders across 82 countries." },
      { property: "og:title", content: "About — Spacecodetech" },
      { property: "og:description", content: "The studio behind the weave." },
      { property: "og:url", content: "/about" },
    ],
    links: [{ rel: "canonical", href: "/about" }],
  }),
});

const VALUES = [
  ["Craft over speed", "We measure our work by how long it lasts, not how quickly it shipped."],
  ["Founders first", "Every project begins with the person behind the brand, never the brief."],
  ["Restraint as a tool", "The best marks say more with less. We defend white space."],
  ["Honest partnership", "Straight talk, transparent pricing, unlimited revisions."],
];

const STATS = [
  ["5,000+", "Brands woven"],
  ["82", "Countries served"],
  ["4.9★", "Average rating"],
  ["12h", "Avg. response"],
];

const TEAM = [
  { name: "Miracle Onagun", role: "Founder · Creative Director", i: "MO", hue: 30 },
  { name: "Kian Reyes", role: "Head of Strategy", i: "KR", hue: 45 },
  { name: "Timmy David", role: "Design Lead", i: "TD", hue: 20 },
  { name: "Theo Larsen", role: "Engineering Lead", i: "TL", hue: 200 },
  { name: "Sana Iyer", role: "Brand Producer", i: "SI", hue: 340 },
  { name: "Marco Devlin", role: "Motion Director", i: "MD", hue: 15 },
];

function AboutPage() {
  return (
    <>
      <PageHero
        kicker="The studio"
        title={<>Small studio. <em className="text-gold-gradient not-italic">Big loom.</em></>}
        intro="Spacecodetech is a boutique brand & code studio of strategists, designers, and engineers building legacies for founders in 82 countries."
      />

      <section className="py-24 px-6">
        <div className="max-w-4xl mx-auto space-y-6 text-lg leading-relaxed text-foreground/85">
          <p>
            We started with a simple thesis: the founders shaping the next decade of culture deserve the same craftsmanship reserved for heritage houses — without the six-figure retainer.
          </p>
          <p>
            So we built a studio around the loom. A slow tool, worked patiently, producing something that outlasts its maker. Every mark, every page, every package is woven with the same care.
          </p>
          <p>
            We don't chase trends. We don't count revisions. We stay in your story long after launch, because your brand's next chapter matters to us too.
          </p>
        </div>
      </section>

      <section className="py-20 px-6 border-y border-border bg-muted/20">
        <div className="max-w-6xl mx-auto grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
          {STATS.map(([n, l]) => (
            <div key={l}>
              <div className="font-serif italic text-5xl text-gold-gradient">{n}</div>
              <div className="text-xs tracking-widest uppercase text-muted-foreground mt-2">{l}</div>
            </div>
          ))}
        </div>
      </section>

      <section className="py-24 px-6">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <p className="text-xs tracking-[0.3em] uppercase text-gold-deep mb-4">What we hold</p>
            <h2 className="font-serif italic text-5xl">Four values, woven in.</h2>
          </div>
          <div className="grid md:grid-cols-2 gap-6">
            {VALUES.map(([t, b], i) => (
              <div key={t} className="rounded-2xl border border-border p-5 sm:p-8 lg:p-10 bg-card/40">
                <div className="text-xs text-gold tracking-widest mb-4">0{i + 1}</div>
                <h3 className="font-serif italic text-3xl mb-4">{t}</h3>
                <p className="text-muted-foreground leading-relaxed">{b}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-24 px-6 border-t border-border bg-muted/20">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <p className="text-xs tracking-[0.3em] uppercase text-gold-deep mb-4">The weavers</p>
            <h2 className="font-serif italic text-5xl">Meet the studio.</h2>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-3 gap-6">
            {TEAM.map((m) => (
              <div key={m.name} className="text-center">
                <div className="relative aspect-square rounded-2xl overflow-hidden border border-border mb-4" style={{ background: `radial-gradient(circle at 30% 30%, hsl(${m.hue} 30% 30%), hsl(${m.hue} 40% 10%))` }}>
                  <div className="absolute inset-0 grid place-items-center">
                    <span className="font-serif italic text-6xl text-gold/70">{m.i}</span>
                  </div>
                </div>
                <div className="font-serif italic text-xl">{m.name}</div>
                <div className="text-xs tracking-widest uppercase text-muted-foreground mt-1">{m.role}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-24 px-6">
        <div className="max-w-3xl mx-auto text-center">
          <h2 className="font-serif italic text-4xl md:text-5xl">Want to weave with us?</h2>
          <div className="mt-8 flex flex-wrap gap-4 justify-center">
            <Link to="/contact" className="btn-gold hover:btn-gold-hover">Start a brief</Link>
            <a href="mailto:careers@spacecodetech.com" className="btn-ghost-gold hover:bg-gold/10">Careers</a>
          </div>
        </div>
      </section>
    </>
  );
}
