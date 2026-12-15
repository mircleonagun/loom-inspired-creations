import { Link } from "@tanstack/react-router";
import { useEffect, useRef, useState } from "react";

const NAV = [
  { label: "Work", to: "/work" },
  { label: "Services", to: "/services" },
  { label: "Process", to: "/process" },
  { label: "About", to: "/about" },
  { label: "Journal", to: "/journal" },
] as const;

export function Logo() {
  return (
    <div className="flex flex-col items-start leading-none">
      <span className="font-serif italic text-2xl tracking-wide text-gold-gradient">
        Spacecodetech
      </span>
      <span className="text-[0.55rem] tracking-[0.4em] text-muted-foreground mt-1">
        BRAND · CODE · CRAFT
      </span>
    </div>
  );
}

export function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const menuButton = useRef<HTMLButtonElement>(null);
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);
  useEffect(() => {
    if (!open) return;
    const closeOnEscape = (event: KeyboardEvent) => {
      if (event.key !== "Escape") return;
      setOpen(false);
      menuButton.current?.focus();
    };
    window.addEventListener("keydown", closeOnEscape);
    return () => window.removeEventListener("keydown", closeOnEscape);
  }, [open]);
  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled || open ? "backdrop-blur-md bg-background/70 border-b border-border" : ""
      }`}
    >
      <div className="max-w-7xl mx-auto flex items-center justify-between gap-4 px-4 py-3 sm:px-6 lg:py-5">
        <Link to="/" aria-label="Spacecodetech home" onClick={() => setOpen(false)}>
          <Logo />
        </Link>
        <nav aria-label="Main navigation" className="hidden lg:flex items-center gap-6 xl:gap-10 text-xs tracking-[0.2em] uppercase text-muted-foreground">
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
        <Link to="/contact" className="hidden lg:inline-flex btn-ghost-gold hover:bg-gold/10">
          Start a Brief <span aria-hidden>↗</span>
        </Link>
        <button
          ref={menuButton}
          type="button"
          className="grid size-11 content-center justify-items-center gap-1.5 rounded-full text-gold hover:bg-gold/10 lg:hidden"
          aria-label="Toggle menu"
          aria-expanded={open}
          aria-controls="mobile-navigation"
          onClick={() => setOpen((v) => !v)}
        >
          <div className="w-6 h-[2px] bg-current" />
          <div className="w-6 h-[2px] bg-current" />
        </button>
      </div>
      <div id="mobile-navigation" hidden={!open} className="max-h-[calc(100dvh-4.5rem)] overflow-y-auto overscroll-contain border-t border-border bg-background/95 backdrop-blur lg:hidden">
        <nav aria-label="Main navigation" className="mx-auto flex max-w-7xl flex-col px-4 py-3 sm:px-6 text-sm tracking-[0.2em] uppercase">
          {NAV.map((n) => (
            <Link
              key={n.to}
              to={n.to}
              onClick={() => setOpen(false)}
              className="flex min-h-11 items-center rounded-md px-2 hover:text-gold"
              activeProps={{ className: "text-gold" }}
            >
              {n.label}
            </Link>
          ))}
          <Link to="/contact" onClick={() => setOpen(false)} className="btn-ghost-gold mt-2 min-h-11 w-fit">
            Start a Brief ↗
          </Link>
        </nav>
      </div>
    </header>
  );
}

export function Footer() {
  return (
    <footer className="border-t border-border px-4 py-12 sm:px-6 lg:py-16">
      <div className="max-w-6xl mx-auto grid grid-cols-2 gap-x-5 gap-y-8 sm:grid-cols-3 lg:grid-cols-4 lg:gap-10">
        <div className="col-span-full lg:col-span-1">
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
              ["LinkedIn", "https://www.linkedin.com/in/miracle-onagun-ab1b2a174/"],
              ["WhatsApp", "https://wa.me/2347064280764"],
              ["GitHub", "https://github.com/mircleonagun?tab=repositories"],
            ]],
          ] as [string, [string, string][]][]
        ).map(([title, items]) => (
          <div key={title}>
            <div className="text-xs tracking-[0.3em] uppercase text-gold mb-4">{title}</div>
            <ul className="space-y-2 text-sm text-muted-foreground">
              {items.map(([label, href]) =>
                href.startsWith("/") ? (
                  <li key={label}>
                    <Link to={href} className="hover:text-foreground transition">
                      {label}
                    </Link>
                  </li>
                ) : (
                  <li key={label}>
                    <a href={href} target="_blank" rel="noreferrer" className="hover:text-foreground transition">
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
    <section className="relative px-4 pt-28 pb-14 sm:px-6 sm:pt-32 sm:pb-16 lg:pt-40 lg:pb-20 border-b border-border/50">
      <div aria-hidden className="absolute inset-0 pointer-events-none overflow-hidden">
        <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-[60vh] h-[60vh] rounded-full bg-gold/[0.05] blur-3xl" />
      </div>
      <div className="relative max-w-4xl mx-auto text-center">
        <p className="text-xs tracking-[0.3em] uppercase text-gold-deep mb-6">{kicker}</p>
        <h1 className="font-serif italic text-[clamp(2.5rem,7vw,4.5rem)] leading-[1.05] text-balance">{title}</h1>
        {intro && (
          <p className="mt-5 sm:mt-8 text-muted-foreground max-w-2xl mx-auto leading-relaxed">{intro}</p>
        )}
      </div>
    </section>
  );
}
