const web3FormsEndpoint = "https://api.web3forms.com/submit";

export async function submitWeb3Form(form, subject) {
  const accessKey = import.meta.env.VITE_WEB3FORMS_ACCESS_KEY;

  if (!accessKey) {
    throw new Error(
      "The contact form is not configured yet. Please try again later."
    );
  }

  const fields = Object.fromEntries(new FormData(form).entries());
  const response = await fetch(web3FormsEndpoint, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Accept: "application/json",
    },
    body: JSON.stringify({
      ...fields,
      access_key: accessKey,
      from_name: "Summit Valor Website",
      subject,
    }),
  });

  let result;
  try {
    result = await response.json();
  } catch {
    throw new Error("The contact service returned an invalid response.");
  }

  if (
    !response.ok ||
    !result ||
    typeof result !== "object" ||
    result.success !== true
  ) {
    throw new Error(
      result && typeof result.message === "string"
        ? result.message
        : "We couldn't send your message. Please try again."
    );
  }

  return result;
}
