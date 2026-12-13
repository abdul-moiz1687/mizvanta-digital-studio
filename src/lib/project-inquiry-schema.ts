import { z } from "zod";

export const projectInquirySchema = z.object({
  submissionId: z.uuid(),
  name: z.string().trim().min(2).max(100),
  email: z.email().max(254),
  projectType: z.string().trim().min(2).max(120),
  message: z.string().trim().min(20).max(4000),
  website: z.string().max(0),
});

export type ProjectInquiryInput = z.infer<typeof projectInquirySchema>;
