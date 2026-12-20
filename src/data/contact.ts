export type Intent = "writing" | "speaking" | "hiring" | "other";
export interface InquiryField {
  name: string;
  label: string;
  type: "text" | "url" | "date" | "number" | "select" | "budget";
  options?: readonly string[];
  required?: boolean;
  maxLength?: number;
}

export const audienceRanges = ["Not confirmed yet", "1–100", "101–250", "251–500", "501–1,000", "1,001–5,000", "5,001+"] as const;
export const currencies = [
  { code: "USD", label: "USD ($)" },
  { code: "NGN", label: "NGN (₦)" },
  { code: "EUR", label: "EUR (€)" },
  { code: "GBP", label: "GBP (£)" },
  { code: "CAD", label: "CAD (CA$)" },
] as const;

export const intents: { value: Intent; label: string; fields: InquiryField[] }[] = [
  { value: "writing", label: "Write for us", fields: [
    { name: "publication", label: "Publication or website", type: "text", required: true },
    { name: "wordCount", label: "Target word count (optional)", type: "number" },
    { name: "deadline", label: "Deadline (optional)", type: "date" },
    { name: "writingBudget", label: "Budget range (optional)", type: "budget" },
  ] },
  { value: "speaking", label: "Book a talk", fields: [
    { name: "eventName", label: "Event name", type: "text", required: true },
    { name: "eventDate", label: "Event date (optional)", type: "date" },
    { name: "audienceSize", label: "Expected audience size", type: "select", options: audienceRanges },
    { name: "eventFormat", label: "Format and location (optional)", type: "text" },
    { name: "speakingBudget", label: "Budget range (optional)", type: "budget" },
  ] },
  { value: "hiring", label: "Hire me", fields: [
    { name: "company", label: "Company", type: "text", required: true },
    { name: "roleLink", label: "Role link (optional)", type: "url", maxLength: 2000 },
    { name: "roleLocation", label: "Location or remote arrangement (optional)", type: "text" },
  ] },
  { value: "other", label: "Something else", fields: [] },
];

export const contactCopy = {
  draftIntro: "Choose a request, add a little context, and open a draft in Gmail or your email app.",
  providerLabel: "Where would you like to send your email?",
  providerHint: "Gmail opens in your browser. Your default email app opens Apple Mail, Outlook, or whichever app you’ve set up.",
  providers: [
    { value: "default", label: "Default email app", button: "Open email draft" },
    { value: "gmail", label: "Gmail in browser", button: "Open draft in Gmail" },
  ],
  title: "Let’s make something useful.",
  intro: "Tell me what you have in mind: an article, a paid talk, a role, or another collaboration.",
  messageLabel: "What would you like to work on?",
  messageHint: "Share the goal, audience, and any details that would help us decide on a useful next step.",
  successTitle: "Your email draft is ready.",
  successMessage: "Review your draft in your chosen email service and press Send there. Nothing has been sent from this page.",
  send: "Prepare email draft",
  clear: "I’ve sent it — clear my details",
  cleared: "Your details have been cleared. You can start a new inquiry.",
  resetHint: "After sending your email, clear your details below. This page cannot detect whether you sent it.",
  budgetHint: "Choose a currency and enter an amount or range. Leave amounts empty if the budget is still to be discussed.",
  budgetMinimumExample: "e.g. 500",
  budgetMaximumExample: "e.g. 1,500",
  budgetAmountError: "Enter a positive amount or zero, with up to two decimal places (for example, 1,500 or 1500.50).",
  budgetError: "The maximum budget must be at least the minimum budget.",
};
