import { createFileRoute, Link } from "@tanstack/react-router";
import { useState } from "react";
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
  { name: "Musiversal", tag: "Web · Platform", body: "Remote music-production marketplace connecting artists with world-class session musicians.", industry: "Music", link: "https://www.musiversal.com", img: musiversalImg.url },
  { name: "Havenly", tag: "Web · E-Commerce", body: "Online interior-design experience pairing clients with professional designers.", industry: "Interior", link: "https://havenly.com/", img: havenlyImg.url },
  { name: "AfriTickets", tag: "Web · Ticketing", body: "Event-ticketing platform for concerts, festivals, and experiences across Africa.", industry: "Events", link: "https://www.afritickets.com", img: afriticketsImg.url },
  { name: "Computer DR", tag: "Identity · Web", body: "Brand and web presence for a full-service computer repair and IT support company.", industry: "Tech", link: "https://computerdrllc.net/", img: computerdrImg.url },
  { name: "Ovolo Group", tag: "Identity · Web", body: "Hospitality-brand experience for a boutique hotel and lifestyle group.", industry: "Hospitality", link: "https://ovologroup.com/", img: ovoloImg.url },
  { name: "Objectif Lune", tag: "Web · Software", body: "Digital experience for a customer-communications and document-automation software house.", industry: "Software", link: "https://www.objectiflune.com/", img: objectifluneImg.url },
  { name: "Alithya", tag: "Web · Enterprise", body: "Enterprise digital presence for a North-American strategy and technology consulting firm.", industry: "Consulting", link: "https://www.alithya.com/", img: alithyaImg.url },
];

const FILTERS = ["All", "Music", "Interior", "Events", "Tech", "Hospitality", "Software", "Consulting"];

function WorkPage() {
  const [industry, setIndustry] = useState("All");
  const visibleProjects = PROJECTS.filter((project) => industry === "All" || project.industry === industry);

  return (
    <>
      <PageHero
        kicker="Portfolio Warp"
        title={<>Selected <em className="text-gold-gradient not-italic">fabrications.</em></>}
        intro="Selected chapters from the studio archive. Each one a founder, a story, and a brand woven from the first raw fiber."
      />

      <section className="py-20 px-6">
        <div className="max-w-6xl mx-auto">
          <div className="flex flex-wrap gap-2 mb-12 justify-center">
            {FILTERS.map((filter) => (
              <button
                key={filter}
                type="button"
                aria-pressed={industry === filter}
                onClick={() => setIndustry(filter)}
                className="btn-ghost-gold min-h-11 hover:bg-gold/10 aria-pressed:bg-gold/15 !px-4 !py-2 text-xs"
              >
                {filter}
              </button>
            ))}
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {visibleProjects.map((p) => (
              <a key={p.name} href={p.link} target="_blank" rel="noreferrer" className="group cursor-pointer block">
                <div className="relative aspect-[4/5] rounded-2xl overflow-hidden border border-border">
                  <img src={p.img} alt={`${p.name} — ${p.tag}`} loading="lazy" className="absolute inset-0 h-full w-full object-cover object-top transition-transform duration-700 group-hover:scale-105" />
                  <div className="absolute inset-0 bg-gradient-to-t from-background via-background/40 to-transparent" />
                  <div className="absolute top-4 right-4 text-[0.6rem] tracking-[0.3em] uppercase text-gold-soft border border-gold/40 rounded-full px-3 py-1 bg-background/40 backdrop-blur">
                    {p.industry}
                  </div>
                  <div className="absolute bottom-6 left-6 right-6">
                    <div className="text-[0.65rem] tracking-[0.3em] uppercase text-gold mb-2">{p.tag}</div>
                    <div className="font-serif italic text-2xl">{p.name}</div>
                  </div>
                </div>
                <p className="mt-4 text-sm text-muted-foreground">{p.body}</p>
              </a>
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
