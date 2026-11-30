export type ContactPayload = {
  kind: "project" | "role";
  name: string;
  email: string;
  type?: string;
  about?: string;
  budget?: string;
  role?: string;
  website?: string;
  startedAt?: number;
};

export type SendResult = "sent" | "invalid" | "busy" | "failed" | "unconfigured";

/** Posts to /api/contact. Callers show the email/WhatsApp fallback on anything but "sent". */
export async function sendContact(p: ContactPayload): Promise<SendResult> {
  try {
    const res = await fetch("/api/contact", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(p),
    });
    if (res.ok) return "sent";
    if (res.status === 422) return "invalid";
    if (res.status === 429) return "busy";
    if (res.status === 503) return "unconfigured";
    return "failed";
  } catch {
    return "failed";
  }
}
