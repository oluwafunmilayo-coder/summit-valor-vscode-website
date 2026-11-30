export function createEmailDraftHref(subject, fields) {
  const body = Object.entries(fields)
    .filter(([field, value]) => field !== "subject" && String(value).trim())
    .map(
      ([field, value]) =>
        `${field.replaceAll("_", " ")}:\n${String(value).trim()}`
    )
    .join("\n\n");

  return `mailto:hello@summitvalor.com.ng?subject=${encodeURIComponent(
    subject
  )}&body=${encodeURIComponent(body)}`;
}
