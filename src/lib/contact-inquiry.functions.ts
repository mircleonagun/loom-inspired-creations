import { createServerFn } from "@tanstack/react-start";
import { contactInquirySchema } from "./contact-inquiry-schema";

export const submitContactInquiry = createServerFn({ method: "POST" })
  .inputValidator((input) => contactInquirySchema.parse(input))
  .handler(async ({ data }) => {
    const id = crypto.randomUUID();
    const { supabaseAdmin } = await import("@/integrations/supabase/client.server");
    const { error } = await supabaseAdmin.from("contact_submissions").insert({
      id,
      name: data.name,
      email: data.email,
      company: data.company || null,
      website: data.website || null,
      service: data.service,
      budget: data.budget,
      timeline: data.timeline,
      project_details: data.project_details,
    });

    if (error) {
      console.error("[contact-inquiry] Could not save a project inquiry.");
      return { ok: false as const };
    }

    if (data.trap) return { ok: true as const };

    const { notifyOwner } = await import("@lovable.dev/email-js");
    await notifyOwner(
      {
        subject: "New project inquiry",
        text: [
          `Name: ${data.name}`,
          `Email: ${data.email}`,
          `Company: ${data.company || "Not provided"}`,
          `Website: ${data.website || "Not provided"}`,
          `Service: ${data.service}`,
          `Budget: ${data.budget}`,
          `Timeline: ${data.timeline}`,
          "",
          "Project details:",
          data.project_details,
        ].join("\n"),
        replyTo: data.email,
      },
      {
        apiKey: process.env["LOVABLE_API_KEY"],
        idempotencyKey: `project-inquiry-${id}`,
      },
    );

    return { ok: true as const };
  });