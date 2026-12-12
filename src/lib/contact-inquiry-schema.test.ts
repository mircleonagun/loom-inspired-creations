import { describe, expect, it } from "bun:test";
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

describe("contact inquiry validation", () => {
  it("requires a service, budget, timeline, and project details", () => {
    expect(contactInquirySchema.safeParse(validInquiry).success).toBe(true);

    for (const field of ["service", "budget", "timeline", "project_details"] as const) {
      const incomplete = { ...validInquiry };
      delete incomplete[field];
      expect(contactInquirySchema.safeParse(incomplete).success).toBe(false);
    }
  });
});