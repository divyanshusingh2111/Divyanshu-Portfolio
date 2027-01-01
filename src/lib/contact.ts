/** Public contact address. The Connect form delivers here too. */
export const CONTACT_EMAIL = "divyanshuv.singh@gmail.com";

/**
 * FormSubmit relays the form to CONTACT_EMAIL. The first message sent from a
 * new domain triggers an activation email; nothing is delivered until the
 * link in it is clicked.
 */
const ENDPOINT = `https://formsubmit.co/ajax/${CONTACT_EMAIL}`;

export type ContactMessage = { name: string; email: string; subject: string; message: string };

const subjectLine = (m: ContactMessage) => m.subject || `Portfolio message from ${m.name}`;

/** Resolves only when the relay confirms it accepted the message. */
export async function sendContactMessage(m: ContactMessage): Promise<void> {
  const res = await fetch(ENDPOINT, {
    method: "POST",
    headers: { "Content-Type": "application/json", Accept: "application/json" },
    body: JSON.stringify({
      name: m.name,
      email: m.email,
      message: m.message,
      _subject: subjectLine(m),
      _replyto: m.email,
      _template: "table",
    }),
    signal: AbortSignal.timeout(20_000),
  });
  const data = (await res.json().catch(() => null)) as { success?: string | boolean } | null;
  if (!res.ok || String(data?.success) !== "true") throw new Error("Message was not accepted");
}

/** The same message as a prefilled email, for when the relay is unavailable. */
export function contactMailto(m: ContactMessage): string {
  const body = `${m.message}\n\n${m.name}\n${m.email}`;
  return `mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent(subjectLine(m))}&body=${encodeURIComponent(body)}`;
}
