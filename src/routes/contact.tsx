import { createFileRoute } from "@tanstack/react-router";
import { PageHero } from "@/components/site-chrome";
import { Button } from "@/components/ui/button";
import { useServerFn } from "@tanstack/react-start";
import { useState, type FormEvent } from "react";
import { BUDGETS, contactInquirySchema, SERVICES, TIMELINES } from "@/lib/contact-inquiry-schema";
import { submitContactInquiry } from "@/lib/contact-inquiry.functions";

export const Route = createFileRoute("/contact")({
  component: ContactPage,
  head: () => ({
    meta: [
      { title: "Contact — Spacecodetech" },
      { name: "description", content: "Start a brief with Spacecodetech. Share your vision and our strategists will reply within 12 hours." },
      { property: "og:title", content: "Contact — Spacecodetech" },
      { property: "og:description", content: "Tie the first knot." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
      { property: "og:url", content: "/contact" },
    ],
    links: [{ rel: "canonical", href: "/contact" }],
  }),
});

function ContactPage() {
  const submitInquiry = useServerFn(submitContactInquiry);
  const [status, setStatus] = useState<"idle" | "submitting" | "success" | "error">("idle");
  const [errorMessage, setErrorMessage] = useState("");

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    const formData = new FormData(form);
    const getValue = (name: string) => {
      const value = formData.get(name);
      return typeof value === "string" ? value : "";
    };
    const parsed = contactInquirySchema.safeParse({
      name: getValue("name"),
      email: getValue("email"),
      company: getValue("company"),
      website: getValue("website"),
      service: getValue("service"),
      budget: getValue("budget"),
      timeline: getValue("timeline"),
      project_details: getValue("project_details"),
      trap: getValue("trap"),
    });

    if (!parsed.success) {
      setStatus("error");
      setErrorMessage(parsed.error.issues[0]?.message ?? "Please check the form and try again.");
      return;
    }

    setStatus("submitting");
    setErrorMessage("");
    try {
      const result = await submitInquiry({ data: parsed.data });
      if (!result.ok) {
        setStatus("error");
        setErrorMessage("We couldn't save your inquiry. Please try again.");
        return;
      }
      form.reset();
      setStatus("success");
    } catch {
      setStatus("error");
      setErrorMessage("We couldn't send your inquiry. Please try again.");
    }
  }

  return (
    <>
      <PageHero
        kicker="Tie the first knot"
        title={<>Let's weave your <em className="text-gold-gradient not-italic">brand story.</em></>}
        intro="Share a few details and our strategists will reply within 12 hours with the first threads."
      />

      <section className="px-4 py-12 sm:px-6 lg:py-16">
        <div className="max-w-5xl mx-auto grid gap-10 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.45fr)] lg:gap-12">
          {/* Left column */}
          <aside className="space-y-6 lg:space-y-10">
            <div>
              <div className="text-xs tracking-[0.3em] uppercase text-gold mb-3">Email</div>
              <a href="mailto:hello@spacecodetech.com" className="font-serif italic text-2xl wrap-anywhere hover:text-gold">
                hello@spacecodetech.com
              </a>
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
                  <a key={label} href={href} target="_blank" rel="noreferrer" className="btn-ghost-gold min-h-11 hover:bg-gold/10 !text-xs">
                    {label}
                  </a>
                ))}
              </div>
            </div>
          </aside>

          {/* Form */}
          <form
            className="relative min-w-0 rounded-3xl border border-border bg-card/40 p-5 space-y-6 backdrop-blur-sm sm:p-8 xl:p-10"
            onSubmit={handleSubmit}
            noValidate
            aria-busy={status === "submitting"}
          >
            {status === "success" ? (
              <div className="py-16 text-center">
                <div className="text-5xl font-serif italic text-gold-gradient mb-4">Thank you.</div>
                <p className="text-muted-foreground max-w-sm mx-auto">
                  Your inquiry has been received. A strategist will be in touch soon.
                </p>
                <Button type="button" variant="outline" className="mt-8" onClick={() => setStatus("idle")}>
                  Send another inquiry
                </Button>
              </div>
            ) : (
              <>
                <div className="grid sm:grid-cols-2 gap-4">
                  <Field label="Your name" name="name" placeholder="Miracle Onagun" required />
                  <Field label="Email" name="email" type="email" placeholder="you@studio.com" required />
                </div>
                <div className="grid sm:grid-cols-2 gap-4">
                  <Field label="Company" name="company" placeholder="Studio or brand" maxLength={150} />
                  <Field label="Website" name="website" placeholder="yourbrand.com" maxLength={500} />
                </div>

                <div className="grid sm:grid-cols-2 gap-4">
                  <SelectField label="Which thread?" name="service" options={SERVICES} />
                  <SelectField label="Budget" name="budget" options={BUDGETS} />
                </div>

                <SelectField label="Timeline" name="timeline" options={TIMELINES} />

                <div>
                  <label htmlFor="inquiry-project_details" className="text-xs tracking-widest uppercase text-muted-foreground">Project details</label>
                  <textarea
                    id="inquiry-project_details"
                    name="project_details"
                    rows={5}
                    required
                    maxLength={3000}
                    placeholder="Where you're headed, who it's for, what you've tried..."
                    className="mt-3 w-full rounded-md border border-border bg-background px-4 py-3 text-base focus:border-gold focus:outline-none"
                  />
                </div>

                <div aria-hidden="true" className="absolute left-[-10000px] top-auto h-px w-px overflow-hidden">
                  <label htmlFor="inquiry-trap">Leave this field empty</label>
                  <input id="inquiry-trap" name="trap" type="text" tabIndex={-1} autoComplete="off" />
                </div>

                {status === "error" && <p role="alert" className="text-sm text-destructive">{errorMessage}</p>}
                <Button type="submit" disabled={status === "submitting"} className="btn-gold hover:btn-gold-hover h-auto min-h-11 w-full">
                  {status === "submitting" ? "Submitting…" : "Submit Your Brief"}
                </Button>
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
  maxLength,
}: {
  label: string;
  name: string;
  type?: string;
  placeholder?: string;
  required?: boolean;
  maxLength?: number;
}) {
  return (
    <div>
      <label htmlFor={`inquiry-${name}`} className="text-xs tracking-widest uppercase text-muted-foreground">{label}</label>
      <input
        id={`inquiry-${name}`}
        type={type}
        name={name}
        placeholder={placeholder}
        required={required}
        maxLength={maxLength}
        autoComplete={name === "name" ? "name" : name === "email" ? "email" : name === "company" ? "organization" : undefined}
        className="mt-3 w-full rounded-md border border-border bg-background px-4 py-3 text-base focus:border-gold focus:outline-none"
      />
    </div>
  );
}

function SelectField({
  label,
  name,
  options,
}: {
  label: string;
  name: "service" | "budget" | "timeline";
  options: readonly string[];
}) {
  return (
    <div>
      <label htmlFor={`inquiry-${name}`} className="text-xs tracking-widest uppercase text-muted-foreground">{label}</label>
      <select
        id={`inquiry-${name}`}
        name={name}
        required
        defaultValue=""
        className="mt-3 w-full rounded-md border border-border bg-background px-4 py-3 text-base text-foreground focus:border-gold focus:outline-none"
      >
        <option value="" disabled>Select an option</option>
        {options.map((option) => <option key={option} value={option}>{option}</option>)}
      </select>
    </div>
  );
}
