/**
 * ST Solutions Contact Configuration
 * ----------------------------------
 * Single source of truth for the ST Solutions contact inbox.
 * The entire website (Hero contact slot, Email Brief Composer
 * "TO:" field, mailto: launches, and Footer) reads from here.
 */
export const CONTACT_EMAIL = "sriniatal2010@gmail.com";

export function buildMailtoHref(subject: string, body: string): string {
  const params = new URLSearchParams();
  if (subject.trim()) params.set("subject", subject.trim());
  if (body.trim()) params.set("body", body.trim());
  const query = params.toString();
  return `mailto:${CONTACT_EMAIL}${query ? `?${query}` : ""}`;
}
