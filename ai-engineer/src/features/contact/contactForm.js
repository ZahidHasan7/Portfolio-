// Pure helpers for the contact form: validation, encoding and submission.

export const EMPTY_CONTACT_VALUES = Object.freeze({ name: "", email: "", message: "", botField: "" });

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
export const MESSAGE_MIN_LENGTH = 10;

/** Returns a map of field name to error message; empty when the form is valid. */
export function validateContact(values = EMPTY_CONTACT_VALUES) {
  const errors = {};
  const name = values.name?.trim() ?? "";
  const email = values.email?.trim() ?? "";
  const message = values.message?.trim() ?? "";

  if (!name) errors.name = "Please enter your name.";
  if (!email) errors.email = "Please enter your email address.";
  else if (!EMAIL_PATTERN.test(email)) errors.email = "Please enter a valid email address, like name@company.com.";
  if (message.length < MESSAGE_MIN_LENGTH) {
    errors.message = `Please write a message of at least ${MESSAGE_MIN_LENGTH} characters.`;
  }
  return errors;
}

/** Netlify Forms expects a URL-encoded POST containing the form name. */
export function encodeNetlifyForm(formName, values) {
  return new URLSearchParams({
    "form-name": formName,
    name: values.name.trim(),
    email: values.email.trim(),
    message: values.message.trim(),
    "bot-field": values.botField ?? "",
  }).toString();
}

export async function submitNetlifyForm(formName, values, fetchImpl = globalThis.fetch) {
  const response = await fetchImpl("/", {
    method: "POST",
    headers: { "Content-Type": "application/x-www-form-urlencoded" },
    body: encodeNetlifyForm(formName, values),
  });
  if (!response.ok) {
    throw new Error(`Form submission failed with status ${response.status}`);
  }
}
