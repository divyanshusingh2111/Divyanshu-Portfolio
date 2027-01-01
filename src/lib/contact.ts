/** Public contact address. The Connect form delivers here too. */
export const CONTACT_EMAIL = "divyanshuv.singh@gmail.com";

/**
 * Web3Forms access key for CONTACT_EMAIL. It is meant to be public: it can only
 * send mail to the address it was created for. While it is empty, the form
 * opens the visitor's email app with the message filled in.
 */
const WEB3FORMS_ACCESS_KEY: string = "ec12181e-6acc-46bb-8d86-f16ec3d5cca3";

export const canSendDirectly = WEB3FORMS_ACCESS_KEY !== "";

export type ContactMessage = { name: string; email: string; subject: string; message: string };

const subjectLine = (m: ContactMessage) => m.subject || `Portfolio message from ${m.name}`;

/** Resolves only when the relay confirms it accepted the message. */
export async function sendContactMessage(m: ContactMessage): Promise<void> {
  const res = await fetch("https://api.web3forms.com/submit", {
    method: "POST",
    headers: { "Content-Type": "application/json", Accept: "application/json" },
    body: JSON.stringify({
      access_key: WEB3FORMS_ACCESS_KEY,
      subject: subjectLine(m),
      name: m.name,
      email: m.email,
      message: m.message,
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
