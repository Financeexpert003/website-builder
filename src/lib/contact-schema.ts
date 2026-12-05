import { z } from "zod";

export const projectTypes = [
  "Corporate Video",
  "Exhibition / Event Shoot",
  "Cinematic Production",
  "Web Series",
  "Video Editing",
  "Social Media Reels",
  "Other",
] as const;

function isValidCalendarDate(value: string) {
  if (!value) return true;
  if (!/^\d{4}-\d{2}-\d{2}$/.test(value)) return false;
  const parsed = new Date(`${value}T00:00:00.000Z`);
  return Number.isFinite(parsed.getTime()) && parsed.toISOString().slice(0, 10) === value;
}

export const contactEnquirySchema = z.object({
  fullName: z.string().trim().min(2, "Enter your full name.").max(100),
  companyName: z.string().trim().max(160),
  email: z.string().trim().email("Enter a valid email address.").max(254),
  phone: z.string().trim().max(40),
  projectType: z.enum(projectTypes, { error: "Choose a project type." }),
  projectDescription: z.string().trim().min(20, "Add a little more detail about your project.").max(2500),
  expectedProjectDate: z.string().max(10).refine(isValidCalendarDate, "Enter a valid project date."),
  website: z.string().max(120),
});

export type ContactEnquiry = z.infer<typeof contactEnquirySchema>;