import { createServerFn } from "@tanstack/react-start";
import { projectInquirySchema } from "./project-inquiry-schema";
import { submitProjectInquiry } from "./project-inquiry-server";

export const submitProjectInquiryAction = createServerFn({ method: "POST" })
  .validator(projectInquirySchema)
  .handler(async ({ data }) => submitProjectInquiry(data));
