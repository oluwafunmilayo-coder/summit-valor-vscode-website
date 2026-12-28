export function createSubmissionMetadata(form) {
  const fields = Object.fromEntries(new FormData(form).entries());
  return {
    submissionId: crypto.randomUUID(),
    submittedAt: new Date().toISOString(),
    fingerprint: JSON.stringify(fields),
  };
}

export async function submitEnquiry(form, type, metadata) {
  const fields = Object.fromEntries(new FormData(form).entries());
  const response = await fetch("/api/contact", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Accept: "application/json",
    },
    body: JSON.stringify({
      type,
      fields,
      submissionId: metadata.submissionId,
      submittedAt: metadata.submittedAt,
    }),
  });

  let result;
  try {
    result = await response.json();
  } catch {
    throw new Error("The enquiry service returned an invalid response.");
  }

  if (
    !response.ok ||
    !result ||
    result.success !== true ||
    typeof result.message !== "string"
  ) {
    throw new Error(
      result && typeof result.message === "string"
        ? result.message
        : "We couldn't send your enquiry. Please try again."
    );
  }

  return result;
}
