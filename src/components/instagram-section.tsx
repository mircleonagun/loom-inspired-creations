import { Reveal } from "@/components/reveal";
import musiversalImg from "@/assets/work/musiversal.jpg.asset.json";
import havenlyImg from "@/assets/work/havenly.jpg.asset.json";
import afriticketsImg from "@/assets/work/afritickets.jpg.asset.json";
import computerdrImg from "@/assets/work/computerdr.jpg.asset.json";
import ovoloImg from "@/assets/work/ovolo.jpg.asset.json";
import objectifluneImg from "@/assets/work/objectiflune.jpg.asset.json";
import alithyaImg from "@/assets/work/alithya.jpg.asset.json";

const SHOTS = [
  musiversalImg.url,
  havenlyImg.url,
  afriticketsImg.url,
  computerdrImg.url,
  ovoloImg.url,
  objectifluneImg.url,
  alithyaImg.url,
];

const IG_POSTS: [string, string][] = [
  ["2.4k", "86"], ["1.9k", "54"], ["3.1k", "120"], ["980", "32"],
  ["4.5k", "210"], ["1.2k", "41"], ["2.8k", "95"], ["3.6k", "143"],
  ["1.5k", "67"], ["2.1k", "78"], ["5.2k", "264"], ["1.7k", "49"],
];

export function InstagramSection() {
  return (
    <section className="py-24 px-6 border-t border-border/50">
      <div className="max-w-6xl mx-auto">
        <Reveal variant="blur" className="text-center mb-12">
          <p className="text-xs tracking-[0.3em] uppercase text-gold-deep mb-4">Follow the thread</p>
          <h2 className="font-serif italic text-4xl md:text-5xl">@spacecode_tech</h2>
          <a
            href="https://www.instagram.com/spacecode_tech?utm_source=ig_web_button_share_sheet&stkn=ZDNlZDc0MzIxNw=="
            target="_blank"
            rel="noreferrer"
            className="mt-6 inline-block btn-ghost-gold hover:bg-gold/10"
          >
            Follow on Instagram
          </a>
        </Reveal>
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-3">
          {IG_POSTS.map(([likes, comments], i) => (
            <Reveal key={i} delay={i * 40} variant="scale">
              <div className="group relative aspect-square overflow-hidden rounded-xl border border-border bg-card/40">
                <img
                  src={SHOTS[i % SHOTS.length]}
                  alt="Spacecodetech client project preview"
                  loading="lazy"
                  width={912}
                  height={512}
                  className="absolute inset-0 h-full w-full object-cover object-top opacity-80 transition-transform duration-700 group-hover:scale-105"
                />
                <div className="absolute inset-0 grid place-items-center opacity-0 transition-opacity duration-300 group-hover:opacity-100 bg-background/70">
                  <div className="flex items-center gap-5 text-xs tracking-widest text-gold">
                    <span>♥ {likes}</span>
                    <span>✎ {comments}</span>
                  </div>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
