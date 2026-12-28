import assert from "node:assert/strict";
import { afterEach, test } from "node:test";
import handler from "./contact.js";

const originalFetch = globalThis.fetch;
const originalApiKey = process.env.RESEND_API_KEY;
const originalEmailDomain = process.env.RESEND_EMAIL_DOMAIN;

function createRequest(overrides = {}) {
  const submittedAt = new Date().toISOString();
  return {
    method: "POST",
    headers: {
      origin: "https://summit-valor.test",
      host: "summit-valor.test",
      "x-real-ip": `192.0.2.${Math.floor(Math.random() * 200) + 1}`,
    },
    body: {
      type: "contact",
      submissionId: crypto.randomUUID(),
      submittedAt,
      fields: {
        name: "Amina Founder",
        email: "amina@example.com",
        phone: "+2348012345678",
        company: "Amina Studio",
        service: "Other",
        message: "I would like to discuss <script>business growth</script>.",
        botcheck: "",
        privacy_consent: "Agreed",
      },
      ...overrides,
    },
  };
}

async function invoke(request) {
  const response = {
    headers: {},
    setHeader(name, value) {
      this.headers[name] = value;
    },
    status(code) {
      this.statusCode = code;
      return this;
    },
    json(body) {
      this.body = body;
      return this;
    },
  };
  await handler(request, response);
  return response;
}

afterEach(() => {
  globalThis.fetch = originalFetch;
  if (originalApiKey === undefined) {
    delete process.env.RESEND_API_KEY;
  } else {
    process.env.RESEND_API_KEY = originalApiKey;
  }
  if (originalEmailDomain === undefined) {
    delete process.env.RESEND_EMAIL_DOMAIN;
  } else {
    process.env.RESEND_EMAIL_DOMAIN = originalEmailDomain;
  }
});

test("sends an admin notification and acknowledgement before reporting success", async () => {
  process.env.RESEND_API_KEY = "test-api-key";
  process.env.RESEND_EMAIL_DOMAIN = "summitvalor.com.ng";
  const sentEmails = [];
  globalThis.fetch = async (url, options) => {
    sentEmails.push({ url, ...options, body: JSON.parse(options.body) });
    return { ok: true, status: 200 };
  };

  const request = createRequest();
  const result = await invoke(request);

  assert.equal(result.statusCode, 200);
  assert.equal(result.body.success, true);
  assert.equal(sentEmails.length, 2);
  assert.ok(sentEmails.every((email) => email.url === "https://api.resend.com/emails"));
  const adminEmail = sentEmails.find((email) => email.body.to === "hello@summitvalor.com.ng");
  const clientEmail = sentEmails.find((email) => email.body.to === "amina@example.com");
  assert.ok(adminEmail);
  assert.ok(clientEmail);
  assert.match(adminEmail.body.text, /Full name: Amina Founder/);
  assert.match(adminEmail.body.text, /Phone number: \+2348012345678/);
  assert.match(adminEmail.body.text, /Company name: Amina Studio/);
  assert.match(adminEmail.body.text, /Service of interest: Other/);
  assert.match(adminEmail.body.text, /Submission date:/);
  assert.match(adminEmail.body.html, /&lt;script&gt;business growth&lt;\/script&gt;/);
  assert.match(clientEmail.body.text, /Your enquiry has been successfully received/);
  assert.equal(
    adminEmail.headers["Idempotency-Key"],
    `${request.body.submissionId}-admin`
  );
  assert.equal(
    clientEmail.headers["Idempotency-Key"],
    `${request.body.submissionId}-client`
  );
});

test("sends consultation requests through the same review and acknowledgement flow", async () => {
  process.env.RESEND_API_KEY = "test-api-key";
  process.env.RESEND_EMAIL_DOMAIN = "summitvalor.com.ng";
  const sentEmails = [];
  globalThis.fetch = async (url, options) => {
    sentEmails.push({ url, ...options, body: JSON.parse(options.body) });
    return { ok: true, status: 200 };
  };

  const request = createRequest({
    type: "consultation",
    fields: {
      name: "Amina Founder",
      email: "amina@example.com",
      phone: "+2348012345678",
      business_name: "Amina Studio",
      consultation_package: "60-Minute Strategy & Clarity Consultation",
      business_stage: "Startup",
      help_needed: "I need strategic guidance.",
      botcheck: "",
    },
  });
  const result = await invoke(request);

  assert.equal(result.statusCode, 200);
  assert.equal(sentEmails.length, 2);
  assert.match(sentEmails[0].body.text, /Business stage: Startup/);
  assert.match(sentEmails[0].body.text, /strategic guidance/);
  assert.ok(sentEmails.some((email) => email.body.to === "amina@example.com"));
});

test("rejects malformed email addresses without sending mail", async () => {
  process.env.RESEND_API_KEY = "test-api-key";
  process.env.RESEND_EMAIL_DOMAIN = "summitvalor.com.ng";
  let sendCount = 0;
  globalThis.fetch = async () => {
    sendCount += 1;
    return { ok: true, status: 200 };
  };

  const request = createRequest();
  request.body.fields.email = "not-an-email";
  const result = await invoke(request);

  assert.equal(result.statusCode, 400);
  assert.equal(sendCount, 0);
});

test("returns a validation error for missing or malformed request bodies", async () => {
  const missingBody = await invoke({
    method: "POST",
    headers: {
      origin: "https://summit-valor.test",
      host: "summit-valor.test",
    },
  });
  const malformedBody = await invoke({
    ...createRequest(),
    body: "not-an-object",
  });

  assert.equal(missingBody.statusCode, 400);
  assert.equal(malformedBody.statusCode, 400);
});

test("rejects filled honeypot and foreign origins", async () => {
  process.env.RESEND_API_KEY = "test-api-key";
  process.env.RESEND_EMAIL_DOMAIN = "summitvalor.com.ng";
  let sendCount = 0;
  globalThis.fetch = async () => {
    sendCount += 1;
    return { ok: true, status: 200 };
  };

  const spamRequest = createRequest();
  spamRequest.body.fields.botcheck = "spam";
  const spamResult = await invoke(spamRequest);
  const foreignRequest = createRequest();
  foreignRequest.headers.origin = "https://other.example";
  const foreignResult = await invoke(foreignRequest);

  assert.equal(spamResult.statusCode, 400);
  assert.equal(foreignResult.statusCode, 403);
  assert.equal(sendCount, 0);
});

test("does not report success when the email provider rejects delivery", async () => {
  process.env.RESEND_API_KEY = "test-api-key";
  process.env.RESEND_EMAIL_DOMAIN = "summitvalor.com.ng";
  globalThis.fetch = async () => ({ ok: false, status: 500 });

  const result = await invoke(createRequest());
  assert.equal(result.statusCode, 502);
  assert.match(result.body.message, /couldn't send your enquiry/);
});

test("applies a per-address submission limit", async () => {
  process.env.RESEND_API_KEY = "test-api-key";
  process.env.RESEND_EMAIL_DOMAIN = "summitvalor.com.ng";
  globalThis.fetch = async () => ({ ok: true, status: 200 });

  let lastResult;
  for (let index = 0; index < 6; index += 1) {
    const request = createRequest();
    request.headers["x-real-ip"] = "198.51.100.45";
    lastResult = await invoke(request);
  }

  assert.equal(lastResult.statusCode, 429);
});
