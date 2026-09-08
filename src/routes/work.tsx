import { createFileRoute, Link } from "@tanstack/react-router";
import { PageHero } from "@/components/site-chrome";
import musiversalImg from "@/assets/work/musiversal.jpg.asset.json";
import havenlyImg from "@/assets/work/havenly.jpg.asset.json";
import afriticketsImg from "@/assets/work/afritickets.jpg.asset.json";
import computerdrImg from "@/assets/work/computerdr.jpg.asset.json";
import ovoloImg from "@/assets/work/ovolo.jpg.asset.json";
import objectifluneImg from "@/assets/work/objectiflune.jpg.asset.json";
import alithyaImg from "@/assets/work/alithya.jpg.asset.json";

export const Route = createFileRoute("/work")({
  component: WorkPage,
  head: () => ({
    meta: [
      { title: "Work — Spacecodetech" },
      { name: "description", content: "Selected fabrications: brand identities, packaging, and digital products crafted by Spacecodetech." },
      { property: "og:title", content: "Work — Spacecodetech" },
      { property: "og:description", content: "Selected fabrications from our studio." },
      { property: "og:url", content: "/work" },
    ],
    links: [{ rel: "canonical", href: "/work" }],
  }),
});

const PROJECTS = [
  { name: "Kapital Aesthetics", tag: "Identity · Web", body: "Medical-grade minimalist branding for elite aesthetic clinics.", industry: "Beauty", hue: 45 },
  { name: "The Watch Box", tag: "Packaging", body: "Bespoke leather packaging for horology enthusiasts.", industry: "Retail", hue: 30 },
  { name: "Elegant Curls", tag: "Identity", body: "Heritage-first branding celebrating textured hair rituals.", industry: "Beauty", hue: 20 },
  { name: "The Edit Studio", tag: "Web · Print", body: "Editorial-led visual system for a boutique fashion studio.", industry: "Fashion", hue: 15 },
  { name: "Meridian Group", tag: "Identity · Print", body: "Investor-grade identity for a multi-family office.", industry: "Prof. Services", hue: 200 },
  { name: "Studio Forma", tag: "Identity", body: "Sculptural mark for a Milanese product design collective.", industry: "Design", hue: 340 },
  { name: "Aoba Tea", tag: "Packaging", body: "Century-old tradition reimagined for a modern shelf.", industry: "F&B", hue: 130 },
  { name: "Loom Silk", tag: "Identity · Web", body: "Pure silk garment brand identity and web experience.", industry: "Fashion", hue: 60 },
  { name: "Cedar & Co.", tag: "Identity", body: "Warm, timber-rich system for an artisan carpentry brand.", industry: "Retail", hue: 25 },
];

const FILTERS = ["All", "Beauty", "Fashion", "F&B", "Retail", "Prof. Services", "Design"];

function WorkPage() {
  return (
    <>
      <PageHero
        kicker="Portfolio Warp"
        title={<>Selected <em className="text-gold-gradient not-italic">fabrications.</em></>}
        intro="Nine chapters from the studio archive. Each one a founder, a story, and a brand woven from the first raw fiber."
      />

      <section className="py-20 px-6">
        <div className="max-w-6xl mx-auto">
          <div className="flex flex-wrap gap-2 mb-12 justify-center">
            {FILTERS.map((f) => (
              <button key={f} className="btn-ghost-gold hover:bg-gold/10 !px-4 !py-2 text-xs">
                {f}
              </button>
            ))}
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {PROJECTS.map((p) => (
              <article key={p.name} className="group cursor-pointer">
                <div className="relative aspect-[4/5] rounded-2xl overflow-hidden border border-border">
                  <div className="absolute inset-0" style={{ background: `radial-gradient(circle at 30% 30%, hsl(${p.hue} 30% 25%), hsl(${p.hue} 40% 8%))` }} />
                  <div className="absolute inset-0 opacity-30" style={{ backgroundImage: "repeating-linear-gradient(45deg, transparent 0 4px, rgba(255,255,255,0.04) 4px 5px)" }} />
                  <div className="absolute top-4 right-4 text-[0.6rem] tracking-[0.3em] uppercase text-gold-soft border border-gold/40 rounded-full px-3 py-1 bg-background/40 backdrop-blur">
                    {p.industry}
                  </div>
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

      <section className="py-24 px-6 border-t border-border">
        <div className="max-w-3xl mx-auto text-center">
          <h2 className="font-serif italic text-4xl md:text-5xl">Ready to be our next chapter?</h2>
          <div className="mt-8">
            <Link to="/contact" className="btn-gold hover:btn-gold-hover">Start your Brand Story</Link>
          </div>
        </div>
      </section>
    </>
  );
}
