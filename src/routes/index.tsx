import { createFileRoute, Link } from "@tanstack/react-router";
import { InstagramSection } from "@/components/instagram-section";
import { BackToTop, RibbonMarquee, StickySplit, WordReveal } from "@/components/effects";
import musiversalImg from "@/assets/work/musiversal.jpg.asset.json";
import havenlyImg from "@/assets/work/havenly.jpg.asset.json";
import afriticketsImg from "@/assets/work/afritickets.jpg.asset.json";
import computerdrImg from "@/assets/work/computerdr.jpg.asset.json";
import ovoloImg from "@/assets/work/ovolo.jpg.asset.json";
import objectifluneImg from "@/assets/work/objectiflune.jpg.asset.json";
import alithyaImg from "@/assets/work/alithya.jpg.asset.json";
import brandIdentityImg from "@/assets/services/brand-identity.jpg";
import digitalWebImg from "@/assets/services/digital-web.jpg";
import packagingPrintImg from "@/assets/services/packaging-print.jpg";

import {
  CountUp,
  CursorGlow,
  GrainOverlay,
  Magnetic,
  Parallax,
  Preloader,
  Reveal,
  ScrollProgress,
  SplitText,
  TiltCard,
} from "@/components/reveal";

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
  { name: "Musiversal", loc: "USA" },
  { name: "Havenly", loc: "USA" },
  { name: "AfriTickets", loc: "NGA" },
  { name: "Computer DR", loc: "USA" },
  { name: "Ovolo Group", loc: "AUS" },
  { name: "Objectif Lune", loc: "CAN" },
  { name: "Alithya", loc: "CAN" },
  { name: "Spacecodetech Labs", loc: "GLB" },
];


const SERVICES = [
  {
    no: "01",
    kicker: "Thread 1 — Brand Identity",
    title: "We craft your visual story.",
    body: "Logo, brand kit, stationery, and guidelines. A cohesive visual language that speaks before you say a word.",
    items: ["Logo Systems", "Brand Guidelines", "Stationery", "Unlimited Revisions"],
    price: "from $69",
    img: brandIdentityImg,
  },
  {
    no: "02",
    kicker: "Thread 2 — Digital & Web",
    title: "We shape your online presence.",
    body: "Sites, storefronts, and interfaces that carry your identity into every pixel a customer touches.",
    items: ["Website Design", "E-Commerce", "Landing Pages", "Web Systems"],
    price: "from $499",
    img: digitalWebImg,
  },
  {
    no: "03",
    kicker: "Thread 3 — Packaging & Print",
    title: "We stitch tactile experiences.",
    body: "Packaging, print collateral, and unboxing rituals your customers will screenshot, share, and remember.",
    items: ["Packaging Design", "Print Collateral", "Mockups", "Production Ready"],
    price: "from $199",
    img: packagingPrintImg,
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
  { name: "Musiversal", tag: "Music Platform", body: "Unlimited studio-session booking platform — brand system and product web experience.", hue: 45, img: musiversalImg.url, href: "https://www.musiversal.com" },
  { name: "Havenly", tag: "Interior Design", body: "Online interior design marketplace — conversion-focused UI and design storytelling.", hue: 30, img: havenlyImg.url, href: "https://havenly.com/" },
  { name: "AfriTickets", tag: "Events & Ticketing", body: "Pan-African event ticketing platform with fast checkout and organiser dashboards.", hue: 60, img: afriticketsImg.url, href: "https://www.afritickets.com" },
  { name: "Computer DR", tag: "IT Services", body: "Repair and managed IT services brand with a clear, trust-building service site.", hue: 200, img: computerdrImg.url, href: "https://computerdrllc.net/" },
  { name: "Ovolo Group", tag: "Hospitality", body: "Boutique hotel group — bold, playful digital presence and booking journey.", hue: 340, img: ovoloImg.url, href: "https://ovologroup.com/" },
  { name: "Objectif Lune", tag: "Enterprise Software", body: "Document automation software — clean enterprise UX and content architecture.", hue: 210, img: objectifluneImg.url, href: "https://www.objectiflune.com/" },
  { name: "Alithya", tag: "Digital Consulting", body: "Global consultancy — scalable corporate web system across services and regions.", hue: 260, img: alithyaImg.url, href: "https://www.alithya.com/" },
];


const TESTIMONIALS = [
  { q: "Spacecodetech didn't just design a logo; they wove a soul into our company. Every thread felt intentional and undeniably us.", who: "Elsa Castañares", role: "Founder, Silk & Soul", i: "EC" },
  { q: "Our packaging sold out in 48 hours. The unboxing became a ritual our collectors obsess over.", who: "Marcus Vaughn", role: "CEO, The Watch Box", i: "MV" },
  { q: "Bookings jumped 40% in the first month after the rebrand. They understood premium positioning better than we did.", who: "Priya Nair", role: "Director, Kapital Aesthetics", i: "PN" },
  { q: "They made our customers feel seen. 127% Instagram growth and a brand that finally celebrates our heritage.", who: "Daniel Okafor", role: "Owner, Elegant Curls", i: "DO" },
  { q: "Working with Spacecodetech felt like true collaboration. Fast, thoughtful, and every revision made it sharper.", who: "Sofia Bianchi", role: "Creative Lead, Studio Forma", i: "SB" },
  { q: "Delivered in 14 days what other agencies quoted three months for. Quality was never compromised.", who: "James Whitlock", role: "Co-founder, Meridian Group", i: "JW" },
];

const STATS = [
  { n: 5000, suffix: "+", label: "Brands woven" },
  { n: 82, suffix: "", label: "Countries served" },
  { n: 24, suffix: "h", label: "Average delivery" },
  { n: 49, suffix: "", label: "4.9 avg rating", raw: "4.9" },
];

const RATINGS = [
  ["Fiverr", "4.9"],
  ["Etsy", "4.9"],
  ["Google", "4.9"],
  ["Clutch", "4.9"],
];

const INDUSTRIES = ["Beauty", "F&B", "Retail", "Prof Services", "Events"];


function Index() {
  return (
    <div className="min-h-screen bg-background text-foreground overflow-x-hidden">
      <Preloader />
      <GrainOverlay />
      <ScrollProgress />
      <CursorGlow />
      <Hero />
      <RatingsBar />
      <Marquee />
      <Stats />
      {SERVICES.map((s, i) => (
        <ServiceRow key={s.no} data={s} flip={i % 2 === 1} />
      ))}
      <Promises />
      <RibbonMarquee
        items={["Brand Identity", "Packaging", "Web Design", "Art Direction", "Motion", "Strategy"]}
      />
      <Portfolio />
      <StickySplit
        eyebrow="Why Spacecodetech"
        title={"Craft that holds\nits shape."}
        blurb="Every mark we make is tested across the places your customers actually meet you — a shopfront, a shelf, a scroll. Nothing ships until it holds up in all three."
        panels={[
          { no: "01", title: "Strategy first", body: "We map positioning, audience and tone before a single shape is drawn." },
          { no: "02", title: "Designed in systems", body: "Logos, type, colour and layout arrive as one kit, not a folder of files." },
          { no: "03", title: "Built to scale", body: "Assets, templates and guidelines so your team keeps the thread intact." },
        ]}
      />
      <ProcessSection />
      <Testimonials />
      <ContactCTA />
      <InstagramSection />
      <BackToTop />
    </div>
  );
}

function RatingsBar() {
  return (
    <section className="border-y border-border/50 py-8 px-6">
      <div className="max-w-4xl mx-auto grid grid-cols-2 md:grid-cols-4 gap-6">
        {RATINGS.map(([name, score], i) => (
          <Reveal key={name} delay={i * 90} variant="up" className="text-center">
            <div className="text-xs tracking-[0.3em] uppercase text-muted-foreground">{name}</div>
            <div className="mt-2 flex items-center justify-center gap-2">
              <span className="text-gold text-sm">★★★★★</span>
              <span className="font-serif italic text-xl text-gold-gradient">{score}</span>
            </div>
          </Reveal>
        ))}
      </div>
    </section>
  );
}


function Hero() {
  const lines = ["Your Dream.", "Our Craft.", "Your Legacy."];
  return (
    <section className="relative min-h-screen flex flex-col items-center justify-center px-6 pt-32 pb-20">
      <div aria-hidden className="absolute inset-0 pointer-events-none overflow-hidden">
        <div className="absolute -left-40 top-1/3 w-[80vw] h-[2px] bg-gradient-to-r from-transparent via-gold/40 to-transparent blur-[1px] animate-glow-arc" />
        <div className="absolute -right-40 bottom-1/4 w-[70vw] h-[2px] bg-gradient-to-r from-transparent via-gold-deep/30 to-transparent blur-[1px] rotate-[6deg] animate-float-slow" />
        <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-[80vh] h-[80vh] rounded-full bg-gold/[0.04] blur-3xl animate-pulse-glow" />
        <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-[70vh] h-[70vh] rounded-full border border-gold/10 animate-spin-slow" />

        {/* woven thread lines that draw themselves in */}
        <Parallax speed={0.12} className="absolute inset-0">
        <svg className="absolute inset-0 w-full h-full opacity-50" viewBox="0 0 1200 800" preserveAspectRatio="none">
          {[0, 1, 2].map((i) => (
            <path
              key={i}
              d={`M -100 ${240 + i * 140} C 300 ${140 + i * 150}, 900 ${380 + i * 90}, 1300 ${200 + i * 150}`}
              fill="none"
              stroke="url(#threadGrad)"
              strokeWidth="1"
              strokeDasharray="1200"
              className="animate-thread"
              style={{ animationDelay: `${0.4 + i * 0.45}s` }}
            />
          ))}
          <defs>
            <linearGradient id="threadGrad" x1="0" x2="1">
              <stop offset="0%" stopColor="transparent" />
              <stop offset="50%" stopColor="oklch(0.82 0.14 82 / 55%)" />
              <stop offset="100%" stopColor="transparent" />
            </linearGradient>
          </defs>
        </svg>
        </Parallax>

        {/* drifting gold motes */}
        {[...Array(14)].map((_, i) => (
          <span
            key={i}
            className="absolute w-1 h-1 rounded-full bg-gold/50 animate-float-slow"
            style={{
              left: `${(i * 37) % 100}%`,
              top: `${(i * 53) % 100}%`,
              animationDelay: `${i * 0.7}s`,
              animationDuration: `${9 + (i % 5) * 3}s`,
            }}
          />
        ))}
      </div>

      <div className="relative text-center max-w-5xl">
        <h1 className="font-serif italic text-6xl md:text-8xl leading-[1.05] text-foreground">
          {lines.map((l, i) => (
            <span key={l} className="block">
              <SplitText text={l} delay={900 + i * 260} stagger={38} />
            </span>
          ))}
        </h1>
        <p
          className="mt-10 tracking-[0.3em] text-xs uppercase text-muted-foreground animate-fade-up-soft"
          style={{ animationDelay: "1.7s" }}
        >
          Where entrepreneurs become brands
        </p>
        <div className="mt-12 animate-fade-up-soft" style={{ animationDelay: "1.9s" }}>
          <Magnetic>
          <Link to="/contact" className="btn-gold hover:btn-gold-hover relative overflow-hidden group">
            <span className="relative z-10">Start your Brand Story</span>
            <span
              aria-hidden
              className="absolute inset-y-0 w-1/3 bg-white/30 blur-md animate-shimmer"
            />
          </Link>
          </Magnetic>
        </div>

        <div
          className="mt-16 inline-flex items-center gap-4 rounded-full border border-border bg-card/40 backdrop-blur-sm px-5 py-2.5 animate-fade-up-soft"
          style={{ animationDelay: "2.1s" }}
        >
          <div className="flex -space-x-2">
            {[1, 2, 3, 4].map((i) => (
              <div key={i} className="w-8 h-8 rounded-full border-2 border-background transition-transform duration-300 hover:scale-110" style={{ background: `linear-gradient(135deg, hsl(${30 + i * 10} 40% 60%), hsl(${20 + i * 8} 50% 40%))` }} />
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

      <div aria-hidden className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 text-muted-foreground">
        <span className="text-[0.6rem] tracking-[0.3em] uppercase">Scroll</span>
        <span className="w-[1px] h-10 bg-gradient-to-b from-gold/70 to-transparent animate-bob" />
      </div>
    </section>
  );
}

function Marquee() {
  const items = [...CLIENTS, ...CLIENTS];
  return (
    <section className="py-16 border-y border-border/50 bg-background overflow-hidden">
      <Reveal as="p" variant="blur" className="text-center text-xs tracking-[0.3em] uppercase text-muted-foreground mb-10">
        Trusted by <span className="text-gold">5,000+</span> startups in <span className="text-gold">82</span> countries
      </Reveal>
      <p className="text-center text-[0.6rem] tracking-[0.35em] uppercase text-gold-deep mb-6">Pull to explore</p>
      <div className="relative">
        <div aria-hidden className="absolute inset-y-0 left-0 w-32 z-10 bg-gradient-to-r from-background to-transparent" />
        <div aria-hidden className="absolute inset-y-0 right-0 w-32 z-10 bg-gradient-to-l from-background to-transparent" />
        <div className="flex gap-16 animate-marquee marquee-track w-max">
          {items.map((c, i) => (
            <div key={i} className="flex items-center gap-4 shrink-0 group">
              <div className="w-14 h-14 rounded-full border border-border grid place-items-center font-serif italic text-lg text-gold transition-all duration-500 group-hover:border-gold/60 group-hover:shadow-[0_0_24px_oklch(0.72_0.14_72/35%)]">
                {c.name[0]}
              </div>
              <div>
                <div className="font-serif text-lg transition-colors group-hover:text-gold">{c.name}</div>
                <div className="text-xs tracking-widest text-muted-foreground">{c.loc}</div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function Stats() {
  return (
    <section className="py-20 px-6">
      <div className="max-w-6xl mx-auto grid grid-cols-2 md:grid-cols-4 gap-px bg-border rounded-2xl overflow-hidden">
        {STATS.map((s, i) => (
          <Reveal key={s.label} delay={i * 110} variant="up" className="bg-background px-6 py-10 text-center">
            <div className="font-serif italic text-4xl md:text-5xl text-gold-gradient">
              {s.raw ? s.raw : <CountUp to={s.n} suffix={s.suffix} />}
            </div>
            <div className="mt-3 text-[0.65rem] tracking-[0.3em] uppercase text-muted-foreground">{s.label}</div>
          </Reveal>
        ))}
      </div>
    </section>
  );
}

function ServiceRow({ data, flip }: { data: (typeof SERVICES)[number]; flip: boolean }) {
  return (
    <section className="py-32 px-6">
      <div className={`max-w-6xl mx-auto grid md:grid-cols-2 gap-16 items-center ${flip ? "md:[&>*:first-child]:order-2" : ""}`}>
        <Reveal variant={flip ? "right" : "left"}>
          <p className="text-xs tracking-[0.3em] uppercase text-gold-deep mb-6">{data.kicker}</p>
          <h2 className="font-serif italic text-5xl md:text-6xl mb-6">{data.title}</h2>
          <p className="text-muted-foreground text-lg leading-relaxed max-w-md">{data.body}</p>
          <ul className="mt-8 grid grid-cols-2 gap-3 max-w-md">
            {data.items.map((it) => (
              <li key={it} className="flex items-center gap-2 text-sm text-foreground/80 group">
                <span className="w-1 h-1 rounded-full bg-gold transition-all duration-300 group-hover:w-4" />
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
        </Reveal>

        <Reveal variant={flip ? "left" : "right"} delay={120} className="relative aspect-square max-w-md mx-auto w-full">
          <div className="absolute inset-0 rounded-full bg-gradient-to-br from-gold/20 via-transparent to-transparent blur-3xl animate-pulse-glow" />
          <TiltCard className="relative h-full">
            <div className="relative h-full rounded-3xl border border-border bg-card/40 backdrop-blur-sm p-10 flex flex-col justify-between overflow-hidden">
              <span aria-hidden className="absolute -top-1/2 left-0 h-[200%] w-1/4 bg-gradient-to-b from-transparent via-gold/10 to-transparent animate-shimmer" />
              <div className="flex justify-between items-start">
                <div className="w-14 h-14 rounded-full border border-gold/40 grid place-items-center text-gold font-serif italic">S</div>
                <span className="text-6xl font-serif italic text-border">{data.no}</span>
              </div>
              <div className="relative my-6 overflow-hidden rounded-2xl border border-border/60 group">
                <img
                  src={data.img}
                  alt={data.kicker}
                  loading="lazy"
                  width={1024}
                  height={1024}
                  className="aspect-[4/3] w-full object-cover transition-transform duration-700 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-background/60 via-transparent to-transparent" />
              </div>
              <div>
                <div className="text-[0.65rem] tracking-[0.3em] uppercase text-muted-foreground mb-2">Industries Served</div>
                <div className="flex flex-wrap gap-2 mb-5">
                  {INDUSTRIES.map((ind) => (
                    <span key={ind} className="rounded-full border border-border px-3 py-1 text-[0.65rem] tracking-widest uppercase text-foreground/70 transition-colors hover:border-gold/50 hover:text-gold">
                      {ind}
                    </span>
                  ))}
                </div>
                <div className="text-xs tracking-[0.3em] uppercase text-muted-foreground mb-1">{data.kicker.split("—")[1]?.trim()}</div>
                <div className="font-serif italic text-3xl text-gold-gradient">{data.price}</div>
              </div>

            </div>
          </TiltCard>
        </Reveal>
      </div>
    </section>
  );
}

function Promises() {
  return (
    <section className="py-32 px-6 bg-muted/20">
      <div className="max-w-6xl mx-auto">
        <Reveal variant="blur" className="text-center mb-20">
          <p className="text-xs tracking-[0.3em] uppercase text-gold-deep mb-4">Why founders choose us</p>
          <h2 className="font-serif italic text-5xl md:text-6xl">Six promises,<br />woven into every project.</h2>
        </Reveal>
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-px bg-border">
          {PROMISES.map(([n, t, quote, body], i) => (
            <Reveal
              key={n}
              delay={(i % 3) * 120}
              variant="scale"
              className="bg-background p-10 hover:bg-card/60 transition-colors group"
            >
              <div className="text-xs tracking-widest text-gold mb-6">{n}</div>
              <h3 className="font-serif italic text-2xl mb-4 transition-transform duration-500 group-hover:translate-x-1">{t}</h3>
              <p className="text-sm italic text-muted-foreground mb-3">"{quote}"</p>
              <p className="text-sm text-foreground/70 leading-relaxed">{body}</p>
            </Reveal>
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
        <Reveal className="flex items-end justify-between mb-16 flex-wrap gap-4">
          <div>
            <p className="text-xs tracking-[0.3em] uppercase text-gold-deep mb-4">Portfolio Warp</p>
            <h2 className="font-serif italic text-5xl md:text-6xl">Selected Fabrications</h2>
          </div>
          <Link to="/work" className="btn-ghost-gold hover:bg-gold/10">View all work ↗</Link>
        </Reveal>
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {PORTFOLIO.map((p, i) => (
            <Reveal key={p.name} delay={(i % 3) * 140} variant="up">
              <a href={p.href} target="_blank" rel="noreferrer" className="group block">
                <div className="relative aspect-[4/5] rounded-2xl overflow-hidden border border-border card-lift group-hover:card-lift-hover">
                  <div
                    className="absolute inset-0"
                    style={{ background: `radial-gradient(circle at 30% 30%, hsl(${p.hue} 30% 25%), hsl(${p.hue} 40% 8%))` }}
                  />
                  <img
                    src={p.img}
                    alt={`${p.name} website design by Spacecodetech`}
                    loading="lazy"
                    width={912}
                    height={512}
                    className="absolute inset-0 h-full w-full object-cover object-top opacity-85 transition-all duration-[900ms] ease-out group-hover:scale-110 group-hover:opacity-100"
                  />
                  <div className="absolute inset-0 opacity-30" style={{ backgroundImage: "repeating-linear-gradient(45deg, transparent 0 4px, rgba(255,255,255,0.03) 4px 5px)" }} />
                  <div aria-hidden className="absolute inset-0 bg-gradient-to-t from-background via-background/40 to-transparent transition-opacity duration-500 group-hover:opacity-90" />
                  <div className="absolute bottom-6 left-6 right-6 transition-transform duration-500 group-hover:-translate-y-1">
                    <div className="text-[0.65rem] tracking-[0.3em] uppercase text-gold mb-2">{p.tag}</div>
                    <div className="font-serif italic text-2xl">{p.name}</div>
                    <div className="mt-2 h-[1px] w-0 bg-gold transition-all duration-500 group-hover:w-16" />
                  </div>
                </div>
                <p className="mt-4 text-sm text-muted-foreground">{p.body}</p>
              </a>
            </Reveal>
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
        <Reveal variant="blur" className="text-center mb-20">
          <p className="text-xs tracking-[0.3em] uppercase text-gold-deep mb-4">How we weave</p>
          <h2 className="font-serif italic text-5xl md:text-6xl">Our Process</h2>
          <p className="mt-6 max-w-2xl mx-auto text-muted-foreground">
            Four deliberate layers — from the first raw fiber of an idea to the finished, cared-for cloth. This is how a dream becomes a brand.
          </p>
        </Reveal>
        <Reveal className="flex justify-center gap-3 mb-10">
          {PROCESS.map(([n]) => (
            <span
              key={n}
              className="w-12 h-12 rounded-full border border-border grid place-items-center text-xs tracking-widest text-muted-foreground transition-all duration-300 hover:border-gold/60 hover:text-gold"
            >
              {n}
            </span>
          ))}
        </Reveal>
        <div className="grid md:grid-cols-4 gap-px bg-border rounded-2xl overflow-hidden">

          {PROCESS.map(([n, layer, title, body], i) => (
            <Reveal
              key={n}
              delay={i * 130}
              variant="up"
              className="bg-background p-8 min-h-[280px] flex flex-col hover:bg-card/60 transition-colors group"
            >
              <div className="text-5xl font-serif italic text-gold-gradient transition-transform duration-500 group-hover:-translate-y-1">{n}</div>
              <div className="text-[0.65rem] tracking-[0.3em] uppercase text-muted-foreground mt-4">{layer}</div>
              <h3 className="font-serif italic text-3xl mt-2">{title}</h3>
              <p className="mt-4 text-sm text-foreground/70 leading-relaxed">{body}</p>
            </Reveal>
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
        <Reveal variant="blur" className="text-center mb-20">
          <p className="text-xs tracking-[0.3em] uppercase text-gold-deep mb-4">Woven Voices</p>
          <h2 className="font-serif italic text-5xl md:text-6xl">Stitched by those<br />we've served.</h2>
          <p className="mt-4 text-sm text-muted-foreground">
            <span className="text-gold">4.9</span> average · <span className="text-gold">5,000+</span> brands woven
          </p>
        </Reveal>
        <div className="relative space-y-6">
          <div aria-hidden className="absolute inset-y-0 left-0 w-24 z-10 bg-gradient-to-r from-background to-transparent" />
          <div aria-hidden className="absolute inset-y-0 right-0 w-24 z-10 bg-gradient-to-l from-background to-transparent" />
          {[0, 1, 2].map((row) => {
            const slice = TESTIMONIALS.slice(row * 2, row * 2 + 2).concat(TESTIMONIALS);
            return (
              <div
                key={row}
                className={`flex gap-6 w-max marquee-track ${
                  row === 1 ? "animate-marquee-rev-slow" : row === 2 ? "animate-marquee-slow" : "animate-marquee-rev"
                }`}
              >
                {[...slice, ...slice].map((t, i) => (
                  <figure
                    key={`${row}-${i}`}
                    className="w-[340px] shrink-0 rounded-2xl border border-border bg-card/40 p-8 card-lift hover:card-lift-hover"
                  >
                    <div className="text-5xl font-serif italic text-gold leading-none">”</div>
                    <blockquote className="mt-4 text-sm text-foreground/85 italic leading-relaxed">{t.q}</blockquote>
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
            );
          })}
        </div>

      </div>
    </section>
  );
}

function ContactCTA() {
  return (
    <section className="py-32 px-6 relative">
      <div aria-hidden className="absolute inset-0 pointer-events-none">
        <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-[60vh] h-[60vh] rounded-full bg-gold/[0.06] blur-3xl animate-pulse-glow" />
      </div>
      <Reveal variant="blur" className="relative max-w-3xl mx-auto text-center">
        <p className="text-xs tracking-[0.3em] uppercase text-gold-deep mb-6">Tie the first knot</p>
        <h2 className="font-serif italic text-5xl md:text-7xl">Let's weave your<br />brand story.</h2>
        <WordReveal
          text="Tell us about your vision. Share a few details and our strategists will reply within 12 hours with the first threads of your brand."
          className="mt-8 max-w-xl mx-auto leading-relaxed"
        />
        <div className="mt-10 flex flex-wrap items-center justify-center gap-4">
          <Link to="/contact" className="btn-gold hover:btn-gold-hover">Submit Your Brief</Link>
          <a href="mailto:hello@spacecodetech.com" className="btn-ghost-gold hover:bg-gold/10">Email Us</a>
        </div>
        <p className="mt-6 text-xs tracking-widest uppercase text-muted-foreground">
          No commitment · Reply in under 12 hours
        </p>
      </Reveal>
    </section>
  );
}
