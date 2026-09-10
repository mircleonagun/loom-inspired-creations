import { Link } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import logoAsset from "@/assets/logo-icon-gold.png.asset.json";

const NAV = [
  { label: "Work", to: "/work" },
  { label: "Services", to: "/services" },
  { label: "Process", to: "/process" },
  { label: "About", to: "/about" },
  { label: "Journal", to: "/journal" },
] as const;

export function Logo() {
  return (
    <div className="flex items-center gap-3 leading-none">
      <img
        src={logoAsset.url}
        alt="Spacecodetech logo"
        width={33}
        height={28}
        className="h-10 w-10 md:h-11 md:w-11 object-contain"
      />
      <div className="flex flex-col items-start">
        <span className="font-serif italic text-2xl tracking-wide text-gold-gradient">
          Spacecodetech
        </span>
        <span className="text-[0.55rem] tracking-[0.4em] text-muted-foreground mt-0.5">
          BRAND · CODE · CRAFT
        </span>
      </div>
    </div>
  );
}

export function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);
  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled || open ? "backdrop-blur-md bg-background/70 border-b border-border" : ""
      }`}
    >
      <div className="max-w-7xl mx-auto flex items-center justify-between px-6 py-5">
        <Link to="/" aria-label="Spacecodetech home">
          <Logo />
        </Link>
        <nav className="hidden md:flex items-center gap-10 text-xs tracking-[0.2em] uppercase text-muted-foreground">
          {NAV.map((n) => (
            <Link
              key={n.to}
              to={n.to}
              className="hover:text-gold transition-colors"
              activeProps={{ className: "text-gold" }}
            >
              {n.label}
            </Link>
          ))}
        </nav>
        <Link to="/contact" className="hidden md:inline-flex btn-ghost-gold hover:bg-gold/10">
          Start a Brief <span aria-hidden>↗</span>
        </Link>
        <button
          className="md:hidden text-gold"
          aria-label="Toggle menu"
          onClick={() => setOpen((v) => !v)}
        >
          <div className="w-6 h-[2px] bg-current mb-1.5" />
          <div className="w-6 h-[2px] bg-current" />
        </button>
      </div>
      {open && (
        <div className="md:hidden border-t border-border bg-background/95 backdrop-blur">
          <nav className="flex flex-col p-6 gap-4 text-sm tracking-[0.2em] uppercase">
            {NAV.map((n) => (
              <Link
                key={n.to}
                to={n.to}
                onClick={() => setOpen(false)}
                className="hover:text-gold"
              >
                {n.label}
              </Link>
            ))}
            <Link to="/contact" onClick={() => setOpen(false)} className="btn-ghost-gold w-fit">
              Start a Brief ↗
            </Link>
          </nav>
        </div>
      )}
    </header>
  );
}

export function Footer() {
  return (
    <footer className="border-t border-border py-16 px-6">
      <div className="max-w-6xl mx-auto grid md:grid-cols-4 gap-10">
        <div>
          <Logo />
          <p className="text-xs text-muted-foreground mt-4 max-w-xs leading-relaxed">
            A boutique brand & code studio weaving legacies for founders across 82 countries.
          </p>
        </div>
        {(
          [
            ["Studio", [
              ["Work", "/work"],
              ["Services", "/services"],
              ["Process", "/process"],
              ["Journal", "/journal"],
            ]],
            ["Company", [
              ["About", "/about"],
              ["Contact", "/contact"],
            ]],
            ["Elsewhere", [
              ["Instagram", "https://www.instagram.com/spacecode_tech"],
              ["Facebook", "https://web.facebook.com/profile.php?id=61567480205305"],
              ["Behance", "#"],
              ["Dribbble", "#"],
              ["LinkedIn", "#"],
            ]],
          ] as [string, [string, string][]][]
        ).map(([title, items]) => (
          <div key={title}>
            <div className="text-xs tracking-[0.3em] uppercase text-gold mb-4">{title}</div>
            <ul className="space-y-2 text-sm text-muted-foreground">
              {items.map(([label, href]) =>
                href !== "#" ? (
                  <li key={label}>
                    <Link to={href} className="hover:text-foreground transition">
                      {label}
                    </Link>
                  </li>
                ) : (
                  <li key={label}>
                    <a href={href} className="hover:text-foreground transition">
                      {label}
                    </a>
                  </li>
                ),
              )}
            </ul>
          </div>
        ))}
      </div>
      <div className="max-w-6xl mx-auto mt-14 pt-8 border-t border-border flex flex-wrap items-center justify-between gap-4 text-xs text-muted-foreground">
        <div>© {new Date().getFullYear()} Spacecodetech. Woven with care.</div>
        <div className="flex gap-6">
          <a href="#" className="hover:text-gold">Privacy</a>
          <a href="#" className="hover:text-gold">Cookies</a>
          <a href="#" className="hover:text-gold">Terms</a>
        </div>
      </div>
    </footer>
  );
}

export function PageHero({
  kicker,
  title,
  intro,
}: {
  kicker: string;
  title: React.ReactNode;
  intro?: string;
}) {
  return (
    <section className="relative pt-40 pb-20 px-6 border-b border-border/50">
      <div aria-hidden className="absolute inset-0 pointer-events-none overflow-hidden">
        <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-[60vh] h-[60vh] rounded-full bg-gold/[0.05] blur-3xl" />
      </div>
      <div className="relative max-w-4xl mx-auto text-center">
        <p className="text-xs tracking-[0.3em] uppercase text-gold-deep mb-6">{kicker}</p>
        <h1 className="font-serif italic text-5xl md:text-7xl leading-[1.05]">{title}</h1>
        {intro && (
          <p className="mt-8 text-muted-foreground max-w-2xl mx-auto leading-relaxed">{intro}</p>
        )}
      </div>
    </section>
  );
}
