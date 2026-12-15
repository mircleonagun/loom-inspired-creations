import { useEffect, useRef, useState } from "react";

/** Words light up gold as the block scrolls through the viewport. */
export function WordReveal({ text, className = "" }: { text: string; className?: string }) {
  const ref = useRef<HTMLParagraphElement | null>(null);
  const [progress, setProgress] = useState(0);
  const words = text.split(" ");

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    let raf = 0;
    const update = () => {
      raf = 0;
      const r = el.getBoundingClientRect();
      const start = window.innerHeight * 0.85;
      const end = window.innerHeight * 0.25;
      const p = (start - r.top) / (start - end);
      setProgress(Math.max(0, Math.min(1, p)));
    };
    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(update);
    };
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      if (raf) cancelAnimationFrame(raf);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, []);

  return (
    <p ref={ref} className={className}>
      {words.map((w, i) => (
        <span
          key={`${w}-${i}`}
          className="transition-colors duration-500"
          style={{
            color:
              i / words.length <= progress
                ? "var(--color-foreground)"
                : "color-mix(in oklab, var(--color-muted-foreground) 55%, transparent)",
          }}
        >
          {w}{" "}
        </span>
      ))}
    </p>
  );
}

/** Endless gold ribbon of phrases, tilted across the page. */
export function RibbonMarquee({ items }: { items: string[] }) {
  const row = [...items, ...items, ...items];
  return (
    <div aria-hidden className="relative overflow-hidden py-6 my-8 -rotate-2 border-y border-gold/25 bg-gold/[0.04]">
      <div className="flex w-max gap-10 animate-marquee marquee-track">
        {[...row, ...row].map((t, i) => (
          <span
            key={i}
            className="font-serif italic text-2xl md:text-3xl whitespace-nowrap text-gold/80 flex items-center gap-10"
          >
            {t}
            <span className="inline-block h-1.5 w-1.5 rounded-full bg-gold/60" />
          </span>
        ))}
      </div>
    </div>
  );
}

/** Floating gold button that returns to the top once you scroll past a fold. */
export function BackToTop() {
  const [show, setShow] = useState(false);
  useEffect(() => {
    const onScroll = () => setShow(window.scrollY > window.innerHeight * 1.2);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);
  return (
    <button
      type="button"
      aria-label="Back to top"
      onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
      className={`fixed bottom-8 right-8 z-50 grid h-12 w-12 place-items-center rounded-full border border-gold/50 bg-background/80 text-gold backdrop-blur transition-all duration-500 hover:bg-gold/10 ${
        show ? "translate-y-0 opacity-100" : "pointer-events-none translate-y-6 opacity-0"
      }`}
    >
      <span className="text-lg leading-none">↑</span>
    </button>
  );
}

/** Section whose heading pins while the numbered panels scroll past it. */
export function StickySplit({
  eyebrow,
  title,
  blurb,
  panels,
}: {
  eyebrow: string;
  title: string;
  blurb: string;
  panels: { no: string; title: string; body: string }[];
}) {
  return (
    <section className="py-16 sm:py-24 lg:py-32 px-6">
      <div className="mx-auto grid max-w-6xl gap-8 lg:grid-cols-2 lg:gap-16">
        <div className="lg:sticky lg:top-32 lg:self-start">
          <p className="mb-4 text-xs uppercase tracking-[0.3em] text-gold-deep">{eyebrow}</p>
          <h2 className="font-serif text-4xl italic md:text-5xl">{title}</h2>
          <WordReveal text={blurb} className="mt-6 max-w-md text-sm leading-relaxed" />
        </div>
        <div className="space-y-6">
          {panels.map((p) => (
            <article
              key={p.no}
              className="group rounded-2xl border border-border bg-card/40 p-8 card-lift hover:card-lift-hover"
            >
              <div className="flex items-baseline gap-4">
                <span className="font-serif text-3xl italic text-gold/70 transition-colors duration-300 group-hover:text-gold">
                  {p.no}
                </span>
                <h3 className="font-serif text-2xl italic">{p.title}</h3>
              </div>
              <p className="mt-4 text-sm leading-relaxed text-muted-foreground">{p.body}</p>
              <span className="mt-6 block h-px w-0 bg-gradient-to-r from-gold-deep via-gold to-transparent transition-all duration-700 group-hover:w-full" />
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
