export type Intent = "writing" | "speaking" | "hiring" | "other";
export interface InquiryField {
  name: string;
  label: string;
  type: "text" | "url" | "date" | "number";
  required?: boolean;
  maxLength?: number;
}

export const intents: { value: Intent; label: string; fields: InquiryField[] }[] = [
  { value: "writing", label: "Write for us", fields: [
    { name: "publication", label: "Publication or website", type: "text", required: true },
    { name: "wordCount", label: "Target word count (optional)", type: "number" },
    { name: "deadline", label: "Deadline (optional)", type: "date" },
    { name: "writingBudget", label: "Budget range and currency (optional)", type: "text" },
  ] },
  { value: "speaking", label: "Book a talk", fields: [
    { name: "eventName", label: "Event name", type: "text", required: true },
    { name: "eventDate", label: "Event date (optional)", type: "date" },
    { name: "audienceSize", label: "Expected audience size (optional)", type: "number" },
    { name: "eventFormat", label: "Format and location (optional)", type: "text" },
    { name: "speakingBudget", label: "Budget range and currency (optional)", type: "text" },
  ] },
  { value: "hiring", label: "Hire me", fields: [
    { name: "company", label: "Company", type: "text", required: true },
    { name: "roleLink", label: "Role link (optional)", type: "url", maxLength: 2000 },
    { name: "roleLocation", label: "Location or remote arrangement (optional)", type: "text" },
  ] },
  { value: "other", label: "Something else", fields: [] },
];

export const contactCopy = {
  title: "Let’s make something useful.",
  intro: "Tell me what you have in mind: an article, a paid talk, a role, or another collaboration.",
  messageLabel: "What would you like to work on?",
  messageHint: "Share the goal, audience, and any details that would help us decide on a useful next step.",
  successTitle: "Your email draft is ready.",
  successMessage: "Your email app should open with the inquiry filled in. Review it and press Send there. Nothing has been sent from this page.",
  send: "Prepare email draft",
};
