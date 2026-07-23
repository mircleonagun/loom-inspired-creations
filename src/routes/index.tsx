import { createFileRoute, Link } from "@tanstack/react-router";

export const Route = createFileRoute("/")({
  component: Index,
  head: () => ({
    meta: [
      { title: "Spacecodetech — Where entrepreneurs become brands" },
      { name: "description", content: "Brand identity, digital products, and packaging weaved with craft. Legacy brands built for founders." },
      { property: "og:title", content: "Spacecodetech" },
      { property: "og:description", content: "Where entrepreneurs become brands." },
      { property: "og:url", content: "/" },
    ],
    links: [{ rel: "canonical", href: "/" }],
  }),
});

const CLIENTS = [
  { name: "Kapital Aesthetics", loc: "UAE" },
  { name: "The Watch Box", loc: "UK" },
  { name: "Elegant Curls", loc: "USA" },
  { name: "The Edit Studio", loc: "AUS" },
  { name: "Meridian Group", loc: "SGP" },
  { name: "Studio Forma", loc: "ITA" },
  { name: "Aoba Tea", loc: "JPN" },
  { name: "Cedar & Co.", loc: "CAN" },
];

const SERVICES = [
  {
    no: "01",
    kicker: "Thread 1 — Brand Identity",
    title: "We craft your visual story.",
    body: "Logo, brand kit, stationery, and guidelines. A cohesive visual language that speaks before you say a word.",
    items: ["Logo Systems", "Brand Guidelines", "Stationery", "Unlimited Revisions"],
    price: "from $69",
  },
  {
    no: "02",
    kicker: "Thread 2 — Digital & Web",
    title: "We shape your online presence.",
    body: "Sites, storefronts, and interfaces that carry your identity into every pixel a customer touches.",
    items: ["Website Design", "E-Commerce", "Landing Pages", "Web Systems"],
    price: "from $499",
  },
  {
    no: "03",
    kicker: "Thread 3 — Packaging & Print",
    title: "We stitch tactile experiences.",
    body: "Packaging, print collateral, and unboxing rituals your customers will screenshot, share, and remember.",
    items: ["Packaging Design", "Print Collateral", "Mockups", "Production Ready"],
    price: "from $199",
  },
];

const PROMISES = [
  ["01", "Unlimited revisions", "We don't count rounds. We craft until you love it.", "Your satisfaction isn't a promise — it's our process."],
  ["02", "12–24 hour delivery", "Momentum matters when you're building a dream.", "Designs and revisions delivered same day or next morning."],
  ["03", "100% bespoke", "Your story isn't a template. Your brand shouldn't be either.", "Every design crafted from scratch for your vision alone."],
  ["04", "24/7 by your side", "Your brand doesn't sleep. Neither does our support.", "Dedicated account manager. Always responsive. Always human."],
  ["05", "Aftercare for life", "We stay in your story. The next chapter matters to us too.", "Post-delivery support, brand maintenance, ongoing guidance."],
  ["06", "Accessible pricing", "Every dream deserves a world-class brand story.", "Premium craftsmanship from $69. Complete launches from $499."],
];

const PORTFOLIO = [
  { name: "Kapital Aesthetics", tag: "Gauze Texture", body: "Medical-grade minimalist branding for elite clinics.", hue: 45 },
  { name: "The Watch Box", tag: "Leather Fold", body: "Bespoke leather packaging for horology enthusiasts.", hue: 30 },
  { name: "Loom Silk", tag: "Silk Weave", body: "Pure silk garment brand identity and web experience.", hue: 60 },
];

const TESTIMONIALS = [
  { q: "Spacecodetech didn't just design a logo; they wove a soul into our company. Every thread felt intentional and undeniably us.", who: "Elsa Castañares", role: "Founder, Silk & Soul", i: "EC" },
  { q: "Our packaging sold out in 48 hours. The unboxing became a ritual our collectors obsess over.", who: "Marcus Vaughn", role: "CEO, The Watch Box", i: "MV" },
  { q: "Bookings jumped 40% in the first month after the rebrand. They understood premium positioning better than we did.", who: "Priya Nair", role: "Director, Kapital Aesthetics", i: "PN" },
  { q: "They made our customers feel seen. 127% Instagram growth and a brand that finally celebrates our heritage.", who: "Daniel Okafor", role: "Owner, Elegant Curls", i: "DO" },
  { q: "Working with Spacecodetech felt like true collaboration. Fast, thoughtful, and every revision made it sharper.", who: "Sofia Bianchi", role: "Creative Lead, Studio Forma", i: "SB" },
  { q: "Delivered in 14 days what other agencies quoted three months for. Quality was never compromised.", who: "James Whitlock", role: "Co-founder, Meridian Group", i: "JW" },
];

function Index() {
  return (
    <div className="min-h-screen bg-background text-foreground overflow-x-hidden">
      <Hero />
      <Marquee />
      {SERVICES.map((s, i) => (
        <ServiceRow key={s.no} data={s} flip={i % 2 === 1} />
      ))}
      <Promises />
      <Portfolio />
      <ProcessSection />
      <Testimonials />
      <ContactCTA />
    </div>
  );
}

function Hero() {
  return (
    <section className="relative min-h-screen flex flex-col items-center justify-center px-6 pt-32 pb-20">
      <div aria-hidden className="absolute inset-0 pointer-events-none overflow-hidden">
        <div className="absolute -left-40 top-1/3 w-[80vw] h-[2px] bg-gradient-to-r from-transparent via-gold/40 to-transparent blur-[1px] animate-glow-arc" />
        <div className="absolute -right-40 bottom-1/4 w-[70vw] h-[2px] bg-gradient-to-r from-transparent via-gold-deep/30 to-transparent blur-[1px] rotate-[6deg]" />
        <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-[80vh] h-[80vh] rounded-full bg-gold/[0.03] blur-3xl" />
      </div>

      <div className="relative text-center max-w-5xl">
        <h1 className="font-serif italic text-6xl md:text-8xl leading-[1.05] text-foreground">
          <span className="block">Your Dream.</span>
          <span className="block">Our Craft.</span>
          <span className="block">Your Legacy.</span>
        </h1>
        <p className="mt-10 tracking-[0.3em] text-xs uppercase text-muted-foreground">
          Where entrepreneurs become brands
        </p>
        <div className="mt-12">
          <Link to="/contact" className="btn-gold hover:btn-gold-hover">Start your Brand Story</Link>
        </div>

        <div className="mt-16 inline-flex items-center gap-4 rounded-full border border-border bg-card/40 backdrop-blur-sm px-5 py-2.5">
          <div className="flex -space-x-2">
            {[1, 2, 3, 4].map((i) => (
              <div key={i} className="w-8 h-8 rounded-full border-2 border-background" style={{ background: `linear-gradient(135deg, hsl(${30 + i * 10} 40% 60%), hsl(${20 + i * 8} 50% 40%))` }} />
            ))}
          </div>
          <div className="flex items-center gap-2 text-xs">
            <span className="text-gold">★★★★★</span>
            <span className="text-muted-foreground">4.9 Stars</span>
            <span className="text-border">|</span>
            <span className="text-foreground/80">5,000+ Founders</span>
          </div>
        </div>
      </div>
    </section>
  );
}

function Marquee() {
  const items = [...CLIENTS, ...CLIENTS];
  return (
    <section className="py-16 border-y border-border/50 bg-background overflow-hidden">
      <p className="text-center text-xs tracking-[0.3em] uppercase text-muted-foreground mb-10">
        Trusted by <span className="text-gold">5,000+</span> startups in <span className="text-gold">82</span> countries
      </p>
      <div className="relative">
        <div className="flex gap-16 animate-marquee w-max">
          {items.map((c, i) => (
            <div key={i} className="flex items-center gap-4 shrink-0">
              <div className="w-14 h-14 rounded-full border border-border grid place-items-center font-serif italic text-lg text-gold">
                {c.name[0]}
              </div>
              <div>
                <div className="font-serif text-lg">{c.name}</div>
                <div className="text-xs tracking-widest text-muted-foreground">{c.loc}</div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function ServiceRow({ data, flip }: { data: (typeof SERVICES)[number]; flip: boolean }) {
  return (
    <section className="py-32 px-6">
      <div className={`max-w-6xl mx-auto grid md:grid-cols-2 gap-16 items-center ${flip ? "md:[&>*:first-child]:order-2" : ""}`}>
        <div>
          <p className="text-xs tracking-[0.3em] uppercase text-gold-deep mb-6">{data.kicker}</p>
          <h2 className="font-serif italic text-5xl md:text-6xl mb-6">{data.title}</h2>
          <p className="text-muted-foreground text-lg leading-relaxed max-w-md">{data.body}</p>
          <ul className="mt-8 grid grid-cols-2 gap-3 max-w-md">
            {data.items.map((it) => (
              <li key={it} className="flex items-center gap-2 text-sm text-foreground/80">
                <span className="w-1 h-1 rounded-full bg-gold" />
                {it}
              </li>
            ))}
          </ul>
          <div className="mt-10 flex items-center gap-6">
            <div>
              <div className="text-xs tracking-widest uppercase text-muted-foreground">Starting at</div>
              <div className="font-serif italic text-2xl text-gold">{data.price}</div>
            </div>
            <Link to="/services" className="btn-ghost-gold hover:bg-gold/10">Explore thread ↗</Link>
          </div>
        </div>

        <div className="relative aspect-square max-w-md mx-auto w-full">
          <div className="absolute inset-0 rounded-full bg-gradient-to-br from-gold/20 via-transparent to-transparent blur-3xl" />
          <div className="relative h-full rounded-3xl border border-border bg-card/40 backdrop-blur-sm p-10 flex flex-col justify-between">
            <div className="flex justify-between items-start">
              <div className="w-14 h-14 rounded-full border border-gold/40 grid place-items-center text-gold font-serif italic">S</div>
              <span className="text-6xl font-serif italic text-border">{data.no}</span>
            </div>
            <div>
              <div className="text-xs tracking-[0.3em] uppercase text-muted-foreground mb-2">{data.kicker.split("—")[1]?.trim()}</div>
              <div className="font-serif italic text-3xl text-gold-gradient">{data.price}</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function Promises() {
  return (
    <section className="py-32 px-6 bg-muted/20">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-20">
          <p className="text-xs tracking-[0.3em] uppercase text-gold-deep mb-4">Why founders choose us</p>
          <h2 className="font-serif italic text-5xl md:text-6xl">Six promises,<br />woven into every project.</h2>
        </div>
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-px bg-border">
          {PROMISES.map(([n, t, quote, body]) => (
            <div key={n} className="bg-background p-10 hover:bg-card/60 transition-colors">
              <div className="text-xs tracking-widest text-gold mb-6">{n}</div>
              <h3 className="font-serif italic text-2xl mb-4">{t}</h3>
              <p className="text-sm italic text-muted-foreground mb-3">"{quote}"</p>
              <p className="text-sm text-foreground/70 leading-relaxed">{body}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function Portfolio() {
  return (
    <section className="py-32 px-6">
      <div className="max-w-6xl mx-auto">
        <div className="flex items-end justify-between mb-16 flex-wrap gap-4">
          <div>
            <p className="text-xs tracking-[0.3em] uppercase text-gold-deep mb-4">Portfolio Warp</p>
            <h2 className="font-serif italic text-5xl md:text-6xl">Selected Fabrications</h2>
          </div>
          <Link to="/work" className="btn-ghost-gold hover:bg-gold/10">View all work ↗</Link>
        </div>
        <div className="grid md:grid-cols-3 gap-6">
          {PORTFOLIO.map((p) => (
            <article key={p.name} className="group cursor-pointer">
              <div className="relative aspect-[4/5] rounded-2xl overflow-hidden border border-border">
                <div className="absolute inset-0" style={{ background: `radial-gradient(circle at 30% 30%, hsl(${p.hue} 30% 25%), hsl(${p.hue} 40% 8%))` }} />
                <div className="absolute inset-0 opacity-30" style={{ backgroundImage: "repeating-linear-gradient(45deg, transparent 0 4px, rgba(255,255,255,0.03) 4px 5px)" }} />
                <div className="absolute bottom-6 left-6 right-6">
                  <div className="text-[0.65rem] tracking-[0.3em] uppercase text-gold mb-2">{p.tag}</div>
                  <div className="font-serif italic text-2xl">{p.name}</div>
                </div>
              </div>
              <p className="mt-4 text-sm text-muted-foreground">{p.body}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

const PROCESS = [
  ["01", "Raw Cotton Layer", "Workshop", "We gather the raw fibers of your vision. No assumptions, just pure observation and discovery."],
  ["02", "Spun Silk Layer", "Design", "Threads are spun into cohesive strategies. The visual language begins to take its unique shape."],
  ["03", "Gold Thread Layer", "Deliver", "The shuttle passes. We weave your final assets with surgical precision and a craftsman's touch."],
  ["04", "Finished Linen Layer", "Care", "The knot is tied. We don't just ship and leave; we ensure your brand ages like fine textile."],
];

function ProcessSection() {
  return (
    <section className="py-32 px-6 bg-muted/20">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-20">
          <p className="text-xs tracking-[0.3em] uppercase text-gold-deep mb-4">How we weave</p>
          <h2 className="font-serif italic text-5xl md:text-6xl">Our Process</h2>
          <p className="mt-6 max-w-2xl mx-auto text-muted-foreground">
            Four deliberate layers — from the first raw fiber of an idea to the finished, cared-for cloth. This is how a dream becomes a brand.
          </p>
        </div>
        <div className="grid md:grid-cols-4 gap-px bg-border rounded-2xl overflow-hidden">
          {PROCESS.map(([n, layer, title, body]) => (
            <div key={n} className="bg-background p-8 min-h-[280px] flex flex-col">
              <div className="text-5xl font-serif italic text-gold-gradient">{n}</div>
              <div className="text-[0.65rem] tracking-[0.3em] uppercase text-muted-foreground mt-4">{layer}</div>
              <h3 className="font-serif italic text-3xl mt-2">{title}</h3>
              <p className="mt-4 text-sm text-foreground/70 leading-relaxed">{body}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function Testimonials() {
  return (
    <section className="py-32 px-6">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-20">
          <p className="text-xs tracking-[0.3em] uppercase text-gold-deep mb-4">Woven Voices</p>
          <h2 className="font-serif italic text-5xl md:text-6xl">Stitched by those<br />we've served.</h2>
          <p className="mt-4 text-sm text-muted-foreground">
            <span className="text-gold">4.9</span> average · <span className="text-gold">5,000+</span> brands woven
          </p>
        </div>
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {TESTIMONIALS.map((t) => (
            <figure key={t.who} className="rounded-2xl border border-border bg-card/40 p-8">
              <div className="text-5xl font-serif italic text-gold leading-none">"</div>
              <blockquote className="mt-4 text-foreground/85 italic leading-relaxed">{t.q}</blockquote>
              <figcaption className="mt-6 flex items-center gap-3">
                <div className="w-10 h-10 rounded-full border border-gold/40 grid place-items-center text-xs tracking-widest text-gold">{t.i}</div>
                <div>
                  <div className="text-sm">{t.who}</div>
                  <div className="text-xs text-muted-foreground">{t.role}</div>
                </div>
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}

function ContactCTA() {
  return (
    <section className="py-32 px-6 relative">
      <div aria-hidden className="absolute inset-0 pointer-events-none">
        <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-[60vh] h-[60vh] rounded-full bg-gold/[0.06] blur-3xl" />
      </div>
      <div className="relative max-w-3xl mx-auto text-center">
        <p className="text-xs tracking-[0.3em] uppercase text-gold-deep mb-6">Tie the first knot</p>
        <h2 className="font-serif italic text-5xl md:text-7xl">Let's weave your<br />brand story.</h2>
        <p className="mt-8 text-muted-foreground max-w-xl mx-auto leading-relaxed">
          Tell us about your vision. Share a few details and our strategists will reply within 12 hours with the first threads of your brand.
        </p>
        <div className="mt-10 flex flex-wrap items-center justify-center gap-4">
          <Link to="/contact" className="btn-gold hover:btn-gold-hover">Submit Your Brief</Link>
          <a href="mailto:hello@spacecodetech.com" className="btn-ghost-gold hover:bg-gold/10">Email Us</a>
        </div>
        <p className="mt-6 text-xs tracking-widest uppercase text-muted-foreground">
          No commitment · Reply in under 12 hours
        </p>
      </div>
    </section>
  );
}
