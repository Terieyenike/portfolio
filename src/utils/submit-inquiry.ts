export interface InquirySubmission {
  access_key: string;
  subject: string;
  name: string;
  email: string;
  message: string;
  botcheck: false;
}

export type SubmissionResult = "success" | "limited" | "rejected" | "uncertain";

/** Never retry automatically: a lost response can follow an accepted submission. */
export async function submitInquiry(
  inquiry: InquirySubmission,
  request: typeof fetch = fetch,
): Promise<SubmissionResult> {
  if (!inquiry.access_key.trim()) return "rejected";
  const controller = new AbortController();
  const timeout = setTimeout(() => controller.abort(), 20_000);
  try {
    const response = await request("https://api.web3forms.com/submit", {
      method: "POST",
      headers: { "Content-Type": "application/json", Accept: "application/json" },
      body: JSON.stringify(inquiry),
      signal: controller.signal,
      credentials: "omit",
      referrerPolicy: "no-referrer",
    });
    if (response.status === 429) return "limited";
    if (!response.ok) return response.status >= 500 ? "uncertain" : "rejected";
    const result: unknown = await response.json();
    if (typeof result !== "object" || result === null || !("success" in result)) return "uncertain";
    return result.success === true ? "success" : "rejected";
  } catch {
    return "uncertain";
  } finally {
    clearTimeout(timeout);
  }
}
