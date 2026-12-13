import { z } from "zod";

export const projectInquiryTypes = [
  "Website design & development",
  "E-commerce",
  "Web application",
  "WordPress",
  "SEO",
  "Something else",
] as const;

export const projectInquirySchema = z.object({
  submissionId: z.uuid(),
  name: z.string().trim().min(2).max(100),
  email: z.email().max(254),
  projectType: z.enum(projectInquiryTypes),
  message: z.string().trim().min(20).max(4000),
  website: z.string().max(0),
});

export type ProjectInquiryInput = z.infer<typeof projectInquirySchema>;
export type ProjectInquiryType = (typeof projectInquiryTypes)[number];
