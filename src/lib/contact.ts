import { profile } from "../data/site";

/**
 * Posts the enquiry to the Apps Script web app in integrations/contact-form.gs,
 * which saves it as a Google Forms response. Resolves only when the script
 * confirms the save with `{ ok: true }`.
 */
export async function sendEnquiry(form: HTMLFormElement) {
  const response = await fetch(profile.contactEndpoint, {
    method: "POST",
    body: new URLSearchParams(new FormData(form) as unknown as Record<string, string>),
    credentials: "omit",
  });
  if (!response.ok || (await response.json()).ok !== true) {
    throw new Error("Google Forms did not confirm the submission.");
  }
}
