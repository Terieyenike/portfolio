import { test } from "node:test";
import assert from "node:assert/strict";
import { intents } from "../src/data/contact";
import { prepareInquiry } from "../src/utils/inquiry";
import { submitInquiry, type InquirySubmission } from "../src/utils/submit-inquiry";

const submission: InquirySubmission = {
  access_key: "test-only-not-a-real-key",
  name: "Test visitor",
  email: "visitor@example.test",
  subject: "Test inquiry",
  message: "Test message with accents é, symbols & and\na second line.",
  botcheck: false,
};

test("all request types include only their own context and preserve message text", () => {
  const context = { writing: "Publication sentinel", speaking: "Event sentinel", hiring: "Company sentinel" };
  for (const intent of intents) {
    const values = new FormData();
    for (const [key, value] of Object.entries({
      intent: intent.value, name: submission.name, email: submission.email,
      message: submission.message, publication: context.writing,
      eventName: context.speaking, company: context.hiring,
      writingBudgetMin: "500", writingBudgetMax: "1,500", writingBudgetCurrency: "EUR",
    })) values.set(key, value);
    const { subject, body } = prepareInquiry(values);
    assert.ok(subject.startsWith(intent.label));
    assert.ok(body.includes(submission.message));
    for (const [key, value] of Object.entries(context)) assert.equal(body.includes(value), key === intent.value);
    if (intent.value === "writing") assert.ok(body.includes("€500.00–€1,500.00 (EUR)"));
  }
});

test("submission sends recipient key, reply email and complete message without cookies", async () => {
  let calls = 0;
  const result = await submitInquiry(submission, async (url, options) => {
    calls++;
    assert.equal(url, "https://api.web3forms.com/submit");
    assert.equal(options?.method, "POST");
    assert.equal(options?.credentials, "omit");
    assert.equal(options?.referrerPolicy, "no-referrer");
    assert.deepEqual(JSON.parse(String(options?.body)), submission);
    assert.ok(options?.signal);
    return Response.json({ success: true });
  });
  assert.equal(result, "success");
  assert.equal(calls, 1);
});

test("provider errors and malformed responses never display success or retry", async () => {
  const cases = [
    { response: () => Response.json({ success: false }), expected: "rejected" },
    { response: () => Response.json({ success: true }, { status: 400 }), expected: "rejected" },
    { response: () => new Response(null, { status: 429 }), expected: "limited" },
    { response: () => new Response(null, { status: 503 }), expected: "uncertain" },
    { response: () => new Response("invalid JSON"), expected: "uncertain" },
    { response: () => Response.json({}), expected: "uncertain" },
    { response: () => { throw new TypeError("Network unavailable"); }, expected: "uncertain" },
    { response: () => { throw new DOMException("Timeout", "AbortError"); }, expected: "uncertain" },
  ];
  for (const scenario of cases) {
    let calls = 0;
    assert.equal(await submitInquiry(submission, async () => { calls++; return scenario.response(); }), scenario.expected);
    assert.equal(calls, 1);
  }
});

test("missing access key prevents any provider request", async () => {
  assert.equal(await submitInquiry({ ...submission, access_key: "" }, async () => {
    assert.fail("No network request should be made");
  }), "rejected");
});
