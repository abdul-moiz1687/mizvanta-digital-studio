import type { ProjectInquiryType } from "./project-inquiry-schema";

export const projectInquiryHref = "/contact";

export function projectInquiryHrefFor(projectType: ProjectInquiryType): string {
  const search = new URLSearchParams({ service: projectType });
  return `${projectInquiryHref}?${search.toString()}`;
}
