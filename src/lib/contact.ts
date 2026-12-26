/**
 * Contact form integration point.
 *
 * NEXT_PUBLIC_CONTACT_ENDPOINT: any endpoint that accepts a JSON POST. If it is missing or fails the form
 * shows an error; it never opens the visitor's email app.
 */
export type ContactPayload = {
  name: string;
  email: string;
  phone: string;
  topic: string;
  message: string;
  locale: string;
};

export type ContactResult = { status: "sent" } | { status: "error" };

export async function submitContact(payload: ContactPayload): Promise<ContactResult> {
  const endpoint = process.env.NEXT_PUBLIC_CONTACT_ENDPOINT;
  if (endpoint) {
    try {
      const res = await fetch(endpoint, {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify(payload),
      });
      if (res.ok) return { status: "sent" };
    } catch {
      // shown as an error below
    }
  }
  return { status: "error" };
}
