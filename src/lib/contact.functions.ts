import { createServerFn } from "@tanstack/react-start";

import { contactEnquirySchema } from "@/lib/contact-schema";

export const submitContactEnquiry = createServerFn({ method: "POST" })
  .inputValidator((input: unknown) => contactEnquirySchema.parse(input))
  .handler(async ({ data }) => {
    // Quietly accept bot submissions without persisting them.
    if (data.website.trim()) return { accepted: true };

    const { supabaseAdmin } = await import("@/integrations/supabase/client.server");
    const { error } = await supabaseAdmin.from("contact_submissions").insert({
      full_name: data.fullName,
      company_name: data.companyName || null,
      email: data.email,
      phone: data.phone || null,
      project_type: data.projectType,
      project_description: data.projectDescription,
      expected_project_date: data.expectedProjectDate || null,
    });

    if (error) {
      console.error("A SHOOTIX enquiry could not be saved.");
      return { accepted: false };
    }

    return { accepted: true };
  });