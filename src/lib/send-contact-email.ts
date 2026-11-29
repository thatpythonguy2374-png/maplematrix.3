export type ContactPayload = {
  name: string;
  email?: string;
  phone?: string;
  message?: string;
  service?: string;
  source?: string;
  botcheck?: boolean;
};

export type ContactResult = { ok: true } | { ok: false; error: string };

const WEB3FORMS_URL = "https://api.web3forms.com/submit";

export async function sendContactEmail(
  payload: ContactPayload,
): Promise<ContactResult> {
  // Honeypot was ticked: it's a bot. Pretend success and send nothing.
  if (payload.botcheck) return { ok: true };

  const accessKey = import.meta.env.VITE_WEB3FORMS_ACCESS_KEY;
  if (!accessKey) {
    return {
      ok: false,
      error: "Contact form is not configured. Please try again later.",
    };
  }

  const source = payload.source ?? "Website";

  // Only send fields that have a value, so the email stays clean
  const body: Record<string, string> = {
    access_key: accessKey,
    subject: payload.service
      ? `New enquiry: ${payload.service} (${source})`
      : `New message from ${payload.name} (${source})`,
    from_name: "Maple Matrix Website",
    name: payload.name,
    source,
  };
  if (payload.email) body.email = payload.email; // Web3Forms uses this as reply-to
  if (payload.phone) body.phone = payload.phone;
  if (payload.service) body.service = payload.service;
  if (payload.message) body.message = payload.message;

  try {
    const res = await fetch(WEB3FORMS_URL, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Accept: "application/json",
      },
      body: JSON.stringify(body),
    });

    const data = await res.json();

    if (res.ok && data.success) return { ok: true };

    return {
      ok: false,
      error: data.message || "Something went wrong. Please try again.",
    };
  } catch {
    return {
      ok: false,
      error: "Network error. Please check your connection and try again.",
    };
  }
}