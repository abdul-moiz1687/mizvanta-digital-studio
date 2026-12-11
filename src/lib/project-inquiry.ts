const projectInquiryBody = [
  "Hi Mizvanta Tech,",
  "",
  "I'd like to discuss a project.",
  "",
  "Project overview:",
  "Timeline (if known):",
  "Best way to reach me:",
  "",
  "Thank you.",
].join("\n");

export const projectInquiryHref = `mailto:mizvantatech@gmail.com?subject=${encodeURIComponent(
  "New Project Inquiry - Mizvanta Tech",
)}&body=${encodeURIComponent(projectInquiryBody)}`;