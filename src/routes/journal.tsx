import { createFileRoute, Link } from "@tanstack/react-router";
import { PageHero } from "@/components/site-chrome";
import silenceImage from "@/assets/journal/silence-of-white-space.jpg.asset.json";
import foundersImage from "@/assets/journal/founders-first-brand-brief.jpg.asset.json";
import packagingImage from "@/assets/journal/packaging-that-earns-shelf.jpg.asset.json";
import typographyImage from "@/assets/journal/typography-as-tone.jpg.asset.json";
import aftercareImage from "@/assets/journal/aftercare-is-a-strategy.jpg.asset.json";
import colorImage from "@/assets/journal/color-in-low-light.jpg.asset.json";
import namingImage from "@/assets/journal/naming-without-a-thesaurus.jpg.asset.json";

export const Route = createFileRoute("/journal")({
  component: JournalPage,
  head: () => ({
    meta: [
      { title: "Journal — Spacecodetech" },
      { name: "description", content: "Field notes on brand craft, typography, packaging, and the quiet business of building legacy from the Spacecodetech studio." },
      { property: "og:title", content: "Journal — Spacecodetech" },
      { property: "og:description", content: "Field notes from the studio floor." },
      { property: "og:url", content: "/journal" },
    ],
    links: [{ rel: "canonical", href: "/journal" }],
  }),
});

const POSTS = [
  { slug: "silence-of-white-space", title: "The silence of white space", category: "Craft", date: "Apr 2, 2026", read: "6 min", excerpt: "Why we defend margins like a heritage tailor defends selvage.", image: silenceImage, featured: true },
  { slug: "founders-first-brand-brief", title: "A founder's first brand brief", category: "Playbook", date: "Mar 21, 2026", read: "9 min", excerpt: "The five questions we ask before touching a single pixel.", image: foundersImage },
  { slug: "packaging-that-earns-shelf", title: "Packaging that earns the shelf", category: "Packaging", date: "Mar 10, 2026", read: "5 min", excerpt: "Three tactile decisions that turn boxes into rituals.", image: packagingImage },
  { slug: "typography-as-tone", title: "Typography as tone of voice", category: "Type", date: "Feb 26, 2026", read: "7 min", excerpt: "A serif is not a font. It is a posture.", image: typographyImage },
  { slug: "aftercare-is-a-strategy", title: "Aftercare is a strategy", category: "Business", date: "Feb 14, 2026", read: "4 min", excerpt: "Why the launch is the middle of the project, not the end.", image: aftercareImage },
  { slug: "color-in-low-light", title: "Color in low light", category: "Craft", date: "Feb 3, 2026", read: "8 min", excerpt: "Testing your palette after sundown — a small ritual we swear by.", image: colorImage },
  { slug: "naming-without-a-thesaurus", title: "Naming without a thesaurus", category: "Playbook", date: "Jan 22, 2026", read: "6 min", excerpt: "Twelve naming exercises that avoid the coffee-shop generator trap.", image: namingImage },
];

const CATEGORIES = ["All", "Craft", "Playbook", "Packaging", "Type", "Business"];

function JournalPage() {
  const [featured, ...rest] = POSTS;
  return (
    <>
      <PageHero
        kicker="Field notes"
        title={<>The <em className="text-gold-gradient not-italic">Journal.</em></>}
        intro="Notes from the studio floor on brand craft, typography, packaging, and the quiet business of building legacy."
      />

      <section className="py-20 px-6">
        <div className="max-w-6xl mx-auto">
          <div className="flex flex-wrap gap-2 mb-12 justify-center">
            {CATEGORIES.map((c) => (
              <button key={c} className="btn-ghost-gold hover:bg-gold/10 !px-4 !py-2 text-xs">
                {c}
              </button>
            ))}
          </div>

          {/* Featured */}
          <article className="grid md:grid-cols-2 gap-8 mb-20 group cursor-pointer">
            <div className="relative aspect-[4/3] rounded-2xl overflow-hidden border border-border">
              <img
                src={featured.image.url}
                alt={featured.title}
                width={1024}
                height={768}
                loading="lazy"
                className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent pointer-events-none" />
              <div className="absolute top-4 left-4 text-[0.6rem] tracking-[0.3em] uppercase text-gold border border-gold/40 rounded-full px-3 py-1 bg-background/40 backdrop-blur">
                Featured
              </div>
            </div>
            <div className="flex flex-col justify-center">
              <div className="text-xs tracking-widest uppercase text-gold-deep mb-4">
                {featured.category} · {featured.date} · {featured.read}
              </div>
              <h2 className="font-serif italic text-4xl md:text-5xl group-hover:text-gold-gradient mb-4">
                {featured.title}
              </h2>
              <p className="text-muted-foreground text-lg leading-relaxed mb-6">{featured.excerpt}</p>
              <div><span className="btn-ghost-gold hover:bg-gold/10">Read essay ↗</span></div>
            </div>
          </article>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {rest.map((p) => (
              <article key={p.slug} className="group cursor-pointer">
                <div className="relative aspect-[4/3] rounded-2xl overflow-hidden border border-border mb-4">
                  <img
                    src={p.image.url}
                    alt={p.title}
                    width={1024}
                    height={768}
                    loading="lazy"
                    className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/30 to-transparent pointer-events-none" />
                </div>
                <div className="text-xs tracking-widest uppercase text-gold-deep mb-2">
                  {p.category} · {p.date} · {p.read}
                </div>
                <h3 className="font-serif italic text-2xl mb-2 group-hover:text-gold">{p.title}</h3>
                <p className="text-sm text-muted-foreground leading-relaxed">{p.excerpt}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="py-24 px-6 border-t border-border bg-muted/20">
        <div className="max-w-2xl mx-auto text-center">
          <p className="text-xs tracking-[0.3em] uppercase text-gold-deep mb-4">The dispatch</p>
          <h2 className="font-serif italic text-4xl md:text-5xl">Loomed into your inbox.</h2>
          <p className="mt-4 text-muted-foreground">A monthly note. One essay, one project, one artifact. No noise.</p>
          <form className="mt-8 flex flex-col sm:flex-row gap-3 max-w-md mx-auto" onSubmit={(e) => e.preventDefault()}>
            <input
              type="email"
              placeholder="you@studio.com"
              className="flex-1 bg-background border border-border rounded-full px-5 py-3 text-sm focus:outline-none focus:border-gold"
            />
            <button type="submit" className="btn-gold hover:btn-gold-hover">Subscribe</button>
          </form>
          <div className="mt-8">
            <Link to="/contact" className="text-xs tracking-widest uppercase text-muted-foreground hover:text-gold">
              Or start a brief instead ↗
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
