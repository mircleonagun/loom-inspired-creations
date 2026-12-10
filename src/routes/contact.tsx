import { createFileRoute } from "@tanstack/react-router";
import { PageHero } from "@/components/site-chrome";
import { useState } from "react";

export const Route = createFileRoute("/contact")({
  component: ContactPage,
  head: () => ({
    meta: [
      { title: "Contact — Spacecodetech" },
      { name: "description", content: "Start a brief with Spacecodetech. Share your vision and our strategists will reply within 12 hours." },
      { property: "og:title", content: "Contact — Spacecodetech" },
      { property: "og:description", content: "Tie the first knot." },
      { property: "og:url", content: "/contact" },
    ],
    links: [{ rel: "canonical", href: "/contact" }],
  }),
});

const SERVICES = ["Brand Identity", "Digital & Web", "Packaging & Print", "Motion & Content", "Full launch weave", "Not sure yet"];
const BUDGETS = ["$0 – $1k", "$1k – $5k", "$5k – $15k", "$15k+"];

function ContactPage() {
  const [sent, setSent] = useState(false);

  return (
    <>
      <PageHero
        kicker="Tie the first knot"
        title={<>Let's weave your <em className="text-gold-gradient not-italic">brand story.</em></>}
        intro="Share a few details and our strategists will reply within 12 hours with the first threads."
      />

      <section className="py-16 px-6">
        <div className="max-w-5xl mx-auto grid md:grid-cols-[1fr_1.3fr] gap-16">
          {/* Left column */}
          <aside className="space-y-10">
            <div>
              <div className="text-xs tracking-[0.3em] uppercase text-gold mb-3">Email</div>
              <a href="mailto:hello@spacecodetech.com" className="font-serif italic text-2xl hover:text-gold">
                hello@spacecodetech.com
              </a>
            </div>
            <div>
              <div className="text-xs tracking-[0.3em] uppercase text-gold mb-3">Studio</div>
              <p className="text-foreground/85 leading-relaxed">
                Plot I, Layout, UI Road, Sango, Adj. Ventura, beside Alelluyah Oil, Ibadan, Oyo State.
              </p>
            </div>
            <div>
              <div className="text-xs tracking-[0.3em] uppercase text-gold mb-3">Response time</div>
              <p className="text-foreground/85">Under 12 hours, Monday–Saturday.</p>
            </div>
            <div>
              <div className="text-xs tracking-[0.3em] uppercase text-gold mb-3">Elsewhere</div>
              <div className="flex flex-wrap gap-2">
                {[
                  ["Instagram", "https://www.instagram.com/spacecode_tech"],
                  ["Facebook", "https://web.facebook.com/profile.php?id=61567480205305"],
                  ["LinkedIn", "https://www.linkedin.com/in/miracle-onagun-ab1b2a174/"],
                  ["WhatsApp", "https://wa.me/2347064280764"],
                  ["GitHub", "https://github.com/mircleonagun?tab=repositories"],
                ].map(([label, href]) => (
                  <a key={label} href={href} target="_blank" rel="noreferrer" className="btn-ghost-gold hover:bg-gold/10 !text-xs">
                    {label}
                  </a>
                ))}
              </div>
            </div>
          </aside>

          {/* Form */}
          <form
            className="rounded-3xl border border-border bg-card/40 backdrop-blur-sm p-8 md:p-10 space-y-6"
            onSubmit={(e) => {
              e.preventDefault();
              setSent(true);
            }}
          >
            {sent ? (
              <div className="py-16 text-center">
                <div className="text-5xl font-serif italic text-gold-gradient mb-4">Thank you.</div>
                <p className="text-muted-foreground max-w-sm mx-auto">
                  Your brief is received. A strategist will be in touch within 12 hours with the first thread.
                </p>
              </div>
            ) : (
              <>
                <div className="grid md:grid-cols-2 gap-4">
                  <Field label="Your name" name="name" placeholder="Miracle Onagun" required />
                  <Field label="Email" name="email" type="email" placeholder="you@studio.com" required />
                </div>
                <div className="grid md:grid-cols-2 gap-4">
                  <Field label="Company" name="company" placeholder="Studio or brand" />
                  <Field label="Website" name="site" placeholder="yourbrand.com" />
                </div>

                <div>
                  <label className="text-xs tracking-widest uppercase text-muted-foreground">Which thread?</label>
                  <div className="flex flex-wrap gap-2 mt-3">
                    {SERVICES.map((s) => (
                      <label key={s} className="cursor-pointer">
                        <input type="checkbox" className="peer sr-only" />
                        <span className="btn-ghost-gold hover:bg-gold/10 peer-checked:bg-gold/20 peer-checked:text-foreground peer-checked:border-gold !text-xs">
                          {s}
                        </span>
                      </label>
                    ))}
                  </div>
                </div>

                <div>
                  <label className="text-xs tracking-widest uppercase text-muted-foreground">Budget</label>
                  <div className="flex flex-wrap gap-2 mt-3">
                    {BUDGETS.map((b) => (
                      <label key={b} className="cursor-pointer">
                        <input type="radio" name="budget" className="peer sr-only" />
                        <span className="btn-ghost-gold hover:bg-gold/10 peer-checked:bg-gold/20 peer-checked:text-foreground peer-checked:border-gold !text-xs">
                          {b}
                        </span>
                      </label>
                    ))}
                  </div>
                </div>

                <div>
                  <label className="text-xs tracking-widest uppercase text-muted-foreground">Tell us about the vision</label>
                  <textarea
                    name="message"
                    rows={5}
                    required
                    placeholder="Where you're headed, who it's for, what you've tried..."
                    className="mt-3 w-full bg-background border border-border rounded-2xl px-4 py-3 text-sm focus:outline-none focus:border-gold"
                  />
                </div>

                <button type="submit" className="btn-gold hover:btn-gold-hover w-full">
                  Submit Your Brief
                </button>
                <p className="text-xs text-center tracking-widest uppercase text-muted-foreground">
                  No commitment · Reply in under 12 hours
                </p>
              </>
            )}
          </form>
        </div>
      </section>
    </>
  );
}

function Field({
  label,
  name,
  type = "text",
  placeholder,
  required,
}: {
  label: string;
  name: string;
  type?: string;
  placeholder?: string;
  required?: boolean;
}) {
  return (
    <div>
      <label className="text-xs tracking-widest uppercase text-muted-foreground">{label}</label>
      <input
        type={type}
        name={name}
        placeholder={placeholder}
        required={required}
        className="mt-3 w-full bg-background border border-border rounded-full px-4 py-3 text-sm focus:outline-none focus:border-gold"
      />
    </div>
  );
}
