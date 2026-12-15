import { createFileRoute, Link } from "@tanstack/react-router";
import { PageHero } from "@/components/site-chrome";

export const Route = createFileRoute("/process")({
  component: ProcessPage,
  head: () => ({
    meta: [
      { title: "Process — Spacecodetech" },
      { name: "description", content: "Four deliberate layers — Workshop, Design, Deliver, Care. How Spacecodetech weaves a dream into a brand." },
      { property: "og:title", content: "Process — Spacecodetech" },
      { property: "og:description", content: "How we weave a dream into a brand." },
      { property: "og:url", content: "/process" },
    ],
    links: [{ rel: "canonical", href: "/process" }],
  }),
});

const LAYERS = [
  {
    n: "01",
    layer: "Raw Cotton Layer",
    title: "Workshop",
    body: "We gather the raw fibers of your vision. No assumptions, just pure observation, interviews, and market discovery.",
    steps: ["Founder deep-dive", "Audience mapping", "Competitor audit", "Positioning canvas"],
    days: "3–5 days",
  },
  {
    n: "02",
    layer: "Spun Silk Layer",
    title: "Design",
    body: "Threads are spun into cohesive strategies. Naming, marks, palettes, and voice begin to take unique shape.",
    steps: ["Moodboards", "Logo directions", "Type & color", "Brand voice"],
    days: "7–14 days",
  },
  {
    n: "03",
    layer: "Gold Thread Layer",
    title: "Deliver",
    body: "The shuttle passes. We weave your final assets with surgical precision and a craftsman's touch across every touchpoint.",
    steps: ["Final artwork", "Brand guidelines", "Asset library", "Handover call"],
    days: "5–7 days",
  },
  {
    n: "04",
    layer: "Finished Linen Layer",
    title: "Care",
    body: "The knot is tied. We don't just ship and leave; we ensure your brand ages like fine textile through post-launch aftercare.",
    steps: ["Rollout support", "Vendor liaison", "Quarterly checkups", "Aftercare for life"],
    days: "Ongoing",
  },
];

function ProcessPage() {
  return (
    <>
      <PageHero
        kicker="How we weave"
        title={<>Our <em className="text-gold-gradient not-italic">process.</em></>}
        intro="Four deliberate layers — from the first raw fiber of an idea to the finished, cared-for cloth. This is how a dream becomes a brand."
      />

      <section className="py-20 px-6">
        <div className="max-w-4xl mx-auto space-y-14 md:space-y-24">
          {LAYERS.map((l, idx) => (
            <div key={l.n} className="relative grid md:grid-cols-[120px_1fr] gap-4 md:gap-12">
              <div className="relative">
                <div className="font-serif italic text-5xl md:text-7xl text-gold-gradient">{l.n}</div>
                {idx < LAYERS.length - 1 && (
                  <div className="hidden md:block absolute top-24 left-6 bottom-[-6rem] w-px bg-gradient-to-b from-gold/60 to-transparent" />
                )}
              </div>
              <div>
                <div className="text-[0.65rem] tracking-[0.3em] uppercase text-muted-foreground mb-2">{l.layer}</div>
                <h2 className="font-serif italic text-5xl mb-4">{l.title}</h2>
                <p className="text-muted-foreground text-lg leading-relaxed max-w-xl mb-6">{l.body}</p>
                <div className="flex flex-wrap gap-2 mb-6">
                  {l.steps.map((s) => (
                    <span key={s} className="btn-ghost-gold !px-3 !py-1.5 text-xs !uppercase !tracking-widest">
                      {s}
                    </span>
                  ))}
                </div>
                <div className="text-xs tracking-widest uppercase text-gold">
                  <span className="text-muted-foreground">Timing · </span>{l.days}
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      <section className="py-24 px-6 border-t border-border bg-muted/20">
        <div className="max-w-3xl mx-auto text-center">
          <p className="text-xs tracking-[0.3em] uppercase text-gold-deep mb-4">Tie the first knot</p>
          <h2 className="font-serif italic text-4xl md:text-5xl">Start at the workshop.</h2>
          <p className="mt-6 text-muted-foreground">Tell us about your vision. We'll reply in under 12 hours with the first threads.</p>
          <div className="mt-8">
            <Link to="/contact" className="btn-gold hover:btn-gold-hover">Book a workshop</Link>
          </div>
        </div>
      </section>
    </>
  );
}
