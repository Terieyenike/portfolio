export interface InquirySubmission {
  access_key: string;
  subject: string;
  name: string;
  email: string;
  message: string;
  botcheck: false;
}

export type SubmissionResult = "success" | "limited" | "rejected" | "uncertain";

export interface SubmissionDiagnostic {
  result: SubmissionResult;
  httpStatus?: number;
  reason: "accepted" | "missing-key" | "rate-limit" | "provider-rejected" | "provider-error" | "invalid-response" | "timeout" | "network";
}

/** Never retry automatically: a lost response can follow an accepted submission. */
export async function submitInquiry(
  inquiry: InquirySubmission,
  request: typeof fetch = fetch,
  diagnose?: (details: SubmissionDiagnostic) => void,
): Promise<SubmissionResult> {
  const finish = (details: SubmissionDiagnostic) => {
    diagnose?.(details);
    return details.result;
  };
  if (!inquiry.access_key.trim()) return finish({ result: "rejected", reason: "missing-key" });
  const controller = new AbortController();
  const timeout = setTimeout(() => controller.abort(), 30_000);
  try {
    // Match Web3Forms' browser form integration. Let the browser set the
    // multipart boundary, avoiding the preflight required by a JSON POST.
    const body = new FormData();
    for (const [key, value] of Object.entries(inquiry)) {
      // An unchecked checkbox is omitted, rather than the truthy string "false".
      if (key !== "botcheck") body.set(key, String(value));
    }
    const response = await request("https://api.web3forms.com/submit", {
      method: "POST",
      headers: { Accept: "application/json" },
      body,
      signal: controller.signal,
      credentials: "omit",
      // Preserve the site origin for the provider's browser/spam checks,
      // without sharing the page path, query string, or visitor details.
      referrerPolicy: "strict-origin-when-cross-origin",
    });
    const httpStatus = response.status;
    if (httpStatus === 429) return finish({ result: "limited", reason: "rate-limit", httpStatus });
    if (!response.ok) return finish({ result: httpStatus >= 500 ? "uncertain" : "rejected", reason: "provider-error", httpStatus });
    let result: unknown;
    try { result = await response.json(); }
    catch { return finish({ result: "uncertain", reason: "invalid-response", httpStatus }); }
    if (typeof result !== "object" || result === null || !("success" in result)) return finish({ result: "uncertain", reason: "invalid-response", httpStatus });
    if (result.success === true) return finish({ result: "success", reason: "accepted", httpStatus });
    // Some gateways return a rate-limit failure inside a 200 response.
    const message = "message" in result && typeof result.message === "string" ? result.message : "";
    if (/too many requests|rate.?limit|submission limit|quota/i.test(message)) return finish({ result: "limited", reason: "rate-limit", httpStatus });
    return finish({ result: "rejected", reason: "provider-rejected", httpStatus });
  } catch {
    return finish({ result: "uncertain", reason: controller.signal.aborted ? "timeout" : "network" });
  } finally {
    clearTimeout(timeout);
  }
}
