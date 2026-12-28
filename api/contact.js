const adminEmail = "hello@summitvalor.com.ng";
const resendEndpoint = "https://api.resend.com/emails";
const rateLimitWindowMs = 15 * 60 * 1000;
const rateLimitMaximum = 5;
const requestCounts = new Map();

const consultationNames = new Set([
  "60-Minute Strategy & Clarity Consultation",
  "2-Hour Operations & Funding-Readiness Diagnostic",
]);

const contactServices = new Set([
  ...consultationNames,
  "Investor & Lender Readiness Pack (Pitch Deck + Business Plan)",
  "Startup Foundation & Funding-Readiness Sprint",
  "90-Day Business Restructuring & Systems Implementation",
  "Ongoing Strategic Advisory Retainer",
  "Partnership or collaboration",
  "Other",
]);

function respond(res, status, message) {
  return res.status(status).json({ success: false, message });
}

function escapeHtml(value) {
  return value.replace(/[&<>"']/g, (character) => {
    const entities = {
      "&": "&amp;",
      "<": "&lt;",
      ">": "&gt;",
      '"': "&quot;",
      "'": "&#39;",
    };
    return entities[character];
  });
}

function readField(fields, name, maximumLength, required = false) {
  const value = fields[name];
  if (typeof value !== "string") {
    return required ? null : "";
  }
  const normalized = value.trim();
  if (normalized.length > maximumLength || (required && !normalized)) {
    return null;
  }
  return normalized;
}

function getClientAddress(req) {
  const realIp = req.headers["x-real-ip"];
  if (typeof realIp === "string" && realIp.trim()) {
    return realIp.trim();
  }

  const forwardedFor = req.headers["x-forwarded-for"];
  return typeof forwardedFor === "string"
    ? forwardedFor.split(",")[0].trim()
    : "";
}

function isRateLimited(address, now) {
  if (!address) {
    return false;
  }

  for (const [key, request] of requestCounts) {
    if (now - request.startedAt >= rateLimitWindowMs) {
      requestCounts.delete(key);
    }
  }

  if (requestCounts.size > 1000) {
    const oldestKey = requestCounts.keys().next().value;
    requestCounts.delete(oldestKey);
  }

  const current = requestCounts.get(address);
  if (!current || now - current.startedAt >= rateLimitWindowMs) {
    requestCounts.set(address, { startedAt: now, count: 1 });
    return false;
  }
  if (current.count >= rateLimitMaximum) {
    return true;
  }

  current.count += 1;
  return false;
}

function getSubmission(req) {
  const body = req.body;
  if (
    !body ||
    typeof body !== "object" ||
    Array.isArray(body) ||
    JSON.stringify(body).length > 12000
  ) {
    return null;
  }

  const { type, fields, submissionId, submittedAt } = body;
  if (
    !["contact", "consultation"].includes(type) ||
    !fields ||
    typeof fields !== "object" ||
    Array.isArray(fields) ||
    typeof submissionId !== "string" ||
    !/^[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i.test(
      submissionId
    ) ||
    typeof submittedAt !== "string" ||
    !Number.isFinite(Date.parse(submittedAt)) ||
    Math.abs(Date.now() - Date.parse(submittedAt)) > 24 * 60 * 60 * 1000
  ) {
    return null;
  }

  const name = readField(fields, "name", 120, true);
  const email = readField(fields, "email", 254, true);
  const phone = readField(fields, "phone", 40);
  const company = readField(fields, type === "consultation" ? "business_name" : "company", 160);
  const service = readField(
    fields,
    type === "consultation" ? "consultation_package" : "service",
    160,
    true
  );
  const message = readField(
    fields,
    type === "consultation" ? "help_needed" : "message",
    3000,
    true
  );
  const botcheck = readField(fields, "botcheck", 200);
  const privacyConsent = readField(
    fields,
    "privacy_consent",
    20,
    type === "contact"
  );

  if (
    !name ||
    !email ||
    !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) ||
    phone === null ||
    company === null ||
    !service ||
    !message ||
    botcheck === null ||
    privacyConsent === null ||
    (type === "contact" && privacyConsent !== "Agreed") ||
    (type === "consultation" && !phone)
  ) {
    return null;
  }

  if (type === "contact" && !contactServices.has(service)) {
    return null;
  }
  if (type === "consultation" && !consultationNames.has(service)) {
    return null;
  }

  const businessStage =
    type === "consultation"
      ? readField(fields, "business_stage", 80, true)
      : "";
  if (businessStage === null) {
    return null;
  }

  return {
    type,
    name,
    email,
    phone,
    company,
    service,
    message,
    businessStage,
    submittedAt,
    submissionId,
    botcheck,
  };
}

async function sendEmail({ apiKey, from, to, subject, text, html, idempotencyKey }) {
  let response;
  try {
    response = await fetch(resendEndpoint, {
      method: "POST",
      headers: {
        Authorization: `Bearer ${apiKey}`,
        "Content-Type": "application/json",
        "Idempotency-Key": idempotencyKey,
      },
      body: JSON.stringify({ from, to, subject, text, html }),
    });
  } catch {
    console.error("Resend email request failed.");
    throw new Error("Email delivery failed");
  }

  if (!response.ok) {
    console.error(`Resend email delivery failed with HTTP ${response.status}.`);
    throw new Error("Email delivery failed");
  }
}

export default async function handler(req, res) {
  if (req.method !== "POST") {
    res.setHeader("Allow", "POST");
    return respond(res, 405, "This request method is not supported.");
  }

  const origin = req.headers.origin;
  const host = req.headers.host;
  let originHost = "";
  try {
    originHost = new URL(origin).host.toLowerCase();
  } catch {
    return respond(res, 403, "This submission could not be verified.");
  }
  if (typeof host !== "string" || originHost !== host.toLowerCase()) {
    return respond(res, 403, "This submission could not be verified.");
  }

  const now = Date.now();
  const submission = getSubmission(req);
  if (!submission || submission.botcheck) {
    return respond(res, 400, "Please check your details and try again.");
  }
  if (isRateLimited(getClientAddress(req), now)) {
    return respond(
      res,
      429,
      "Too many submissions. Please wait a few minutes and try again."
    );
  }

  const apiKey = process.env.RESEND_API_KEY;
  const emailDomain = process.env.RESEND_EMAIL_DOMAIN;
  if (
    !apiKey ||
    !emailDomain ||
    !/^[a-z0-9.-]+\.[a-z]{2,}$/i.test(emailDomain)
  ) {
    console.error("Email service configuration is incomplete.");
    return respond(
      res,
      503,
      "Our enquiry service is temporarily unavailable. Please try again later."
    );
  }

  const from = `Summit Valor <hello@${emailDomain}>`;
  const safe = {
    name: escapeHtml(submission.name),
    email: escapeHtml(submission.email),
    phone: escapeHtml(submission.phone || "Not provided"),
    company: escapeHtml(submission.company || "Not provided"),
    service: escapeHtml(submission.service),
    message: escapeHtml(submission.message).replace(/\n/g, "<br>"),
    businessStage: escapeHtml(submission.businessStage || "Not provided"),
    submittedAt: escapeHtml(submission.submittedAt),
  };
  const label = submission.type === "contact" ? "Contact enquiry" : "Consultation request";
  const adminText = [
    `${label} received`,
    `Full name: ${submission.name}`,
    `Email address: ${submission.email}`,
    `Phone number: ${submission.phone || "Not provided"}`,
    `Company name: ${submission.company || "Not provided"}`,
    `Service of interest: ${submission.service}`,
    ...(submission.businessStage ? [`Business stage: ${submission.businessStage}`] : []),
    `Enquiry message: ${submission.message}`,
    `Submission date: ${submission.submittedAt}`,
  ].join("\n");
  const adminHtml = `
    <h1>${label}</h1>
    <p><strong>Full name:</strong> ${safe.name}</p>
    <p><strong>Email address:</strong> ${safe.email}</p>
    <p><strong>Phone number:</strong> ${safe.phone}</p>
    <p><strong>Company name:</strong> ${safe.company}</p>
    <p><strong>Service of interest:</strong> ${safe.service}</p>
    ${submission.businessStage ? `<p><strong>Business stage:</strong> ${safe.businessStage}</p>` : ""}
    <p><strong>Enquiry message:</strong><br>${safe.message}</p>
    <p><strong>Submission date:</strong> ${safe.submittedAt}</p>
  `;
  const acknowledgement =
    "Thank you for contacting Summit Valor Enterprises. Your enquiry has been successfully received. Our team will review your submission and get back to you shortly.";
  const acknowledgementHtml = `
    <p>Thank you for contacting Summit Valor Enterprises.</p>
    <p>Your enquiry has been successfully received. Our team will review your submission and get back to you shortly.</p>
  `;

  const emailResults = await Promise.allSettled([
    sendEmail({
      apiKey,
      from,
      to: adminEmail,
      subject:
        submission.type === "contact"
          ? "New Summit Valor contact enquiry"
          : `Consultation request: ${submission.service}`,
      text: adminText,
      html: adminHtml,
      idempotencyKey: `${submission.submissionId}-admin`,
    }),
    sendEmail({
      apiKey,
      from,
      to: submission.email,
      subject: "We received your enquiry | Summit Valor Enterprises",
      text: acknowledgement,
      html: acknowledgementHtml,
      idempotencyKey: `${submission.submissionId}-client`,
    }),
  ]);
  if (emailResults.some((result) => result.status === "rejected")) {
    return respond(
      res,
      502,
      "We couldn't send your enquiry just now. Please try again."
    );
  }

  return res
    .status(200)
    .json({ success: true, message: "Your enquiry has been received." });
}
