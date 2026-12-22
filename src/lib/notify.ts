import { Resend } from "resend";
import { isSafeWebhookUrl } from "./validation";

type LeadPayload = {
  id: string;
  name: string;
  phone: string;
  email: string;
  zip: string;
  city: string;
  trade: string;
  details: string;
  urgency: string;
};

export async function deliverLead(lead: LeadPayload, contractor?: {
  webhook_url: string | null;
  notify_email: string | null;
  email: string;
  business_name: string;
} | null) {
  const notes: string[] = [];
  const webhookUrl =
    contractor?.webhook_url?.trim() || process.env.LEAD_WEBHOOK_URL?.trim() || "";
  if (webhookUrl) {
    if (!isSafeWebhookUrl(webhookUrl)) {
      notes.push("webhook_skipped_unsafe_url");
    } else {
      try {
        const response = await fetch(webhookUrl, {
          method: "POST",
          headers: { "content-type": "application/json" },
          body: JSON.stringify({ type: "lead.created", lead, contractor: contractor?.business_name ?? null }),
        });
        notes.push(response.ok ? "webhook_sent" : `webhook_status_${response.status}`);
      } catch {
        notes.push("webhook_failed");
      }
    }
  } else {
    notes.push("webhook_unset");
  }

  const apiKey = process.env.RESEND_API_KEY?.trim() ?? "";
  const fromEmail = process.env.FROM_EMAIL?.trim() ?? "";
  const notifyEmail =
    contractor?.notify_email?.trim() ||
    contractor?.email?.trim() ||
    process.env.LEAD_NOTIFY_EMAIL?.trim() ||
    "";

  if (!apiKey || !fromEmail || !notifyEmail) {
    notes.push("email_unset");
    console.log("lead notify skipped: Resend env vars unset", { leadId: lead.id });
    return notes;
  }

  try {
    const resend = new Resend(apiKey);
    await resend.emails.send({
      from: fromEmail,
      to: notifyEmail,
      subject: `New ${lead.trade} lead in ${lead.city} (${lead.urgency})`,
      text: [
        `Name: ${lead.name}`,
        `Phone: ${lead.phone}`,
        `Email: ${lead.email}`,
        `ZIP: ${lead.zip}`,
        `City: ${lead.city}`,
        `Trade: ${lead.trade}`,
        `Urgency: ${lead.urgency}`,
        `Details: ${lead.details}`,
        `Lead ID: ${lead.id}`,
      ].join("\n"),
    });
    notes.push("email_sent");
  } catch {
    notes.push("email_failed");
    console.log("lead email failed", { leadId: lead.id });
  }
  return notes;
}
