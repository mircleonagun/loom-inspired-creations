import { contactInquirySchema } from "./contact-inquiry-schema";

const validInquiry = {
  name: "Miracle Onagun",
  email: "miracle@example.com",
  company: "Spacecodetech",
  website: "spacecodetech.com",
  service: "Brand Identity",
  budget: "$1k – $5k",
  timeline: "Flexible",
  project_details: "We need a new identity for an upcoming launch.",
  trap: "",
};

function assert(condition: boolean, message: string): void {
  if (!condition) throw new Error(message);
}

assert(contactInquirySchema.safeParse(validInquiry).success, "A complete inquiry should pass validation.");

for (const field of ["service", "budget", "timeline", "project_details"] as const) {
  const incomplete: Record<string, unknown> = { ...validInquiry };
  delete incomplete[field];
  assert(!contactInquirySchema.safeParse(incomplete).success, `An inquiry without ${field} must fail validation.`);
}

console.log("Contact inquiry validation checks passed.");