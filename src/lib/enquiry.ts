/**
 * ============================================================================
 *  ENQUIRY SUBMISSION — INTEGRATION POINT
 * ============================================================================
 *  The contact form is NOT connected to a backend yet. Until it is, the form
 *  validates normally and then tells the visitor honestly that the message
 *  was not sent, pointing them to Instagram instead.
 *
 *  To connect it, set NEXT_PUBLIC_ENQUIRY_ENDPOINT in .env.local to any URL
 *  that accepts a JSON POST and returns 2xx, for example:
 *    - a form service (Formspree, Basin, Getform…) form endpoint
 *    - your own Next.js route handler (e.g. src/app/api/enquiry/route.ts)
 *      that forwards to email / CRM (Resend, Postmark, HubSpot…)
 *
 *  Spam protection already in place on the client:
 *    - honeypot field `company` (bots fill it; humans never see it)
 *    - `elapsedMs` time-to-submit, so the server can reject instant posts
 *  Recommended on the server: verify a Cloudflare Turnstile / hCaptcha token
 *  (add it to the payload as `captchaToken`) and rate-limit by IP.
 * ============================================================================
 */

export type ContactMethod = "email" | "whatsapp" | "instagram" | "phone";
export type CoachingInterest = "personalTraining" | "onlineCoaching" | "bodybuilding" | "physique" | "general";

export type EnquiryPayload = {
  name: string;
  email: string;
  country: string;
  contactMethod: ContactMethod;
  /** phone number or Instagram handle when contactMethod ≠ email */
  contactHandle?: string;
  interest: CoachingInterest;
  message: string;
  locale: "en" | "ar";
  /** ms between form render and submit (spam heuristic) */
  elapsedMs: number;
  captchaToken?: string;
};

export type EnquiryResult = "sent" | "not-configured";

export const ENQUIRY_ENDPOINT = process.env.NEXT_PUBLIC_ENQUIRY_ENDPOINT ?? "";

export async function submitEnquiry(payload: EnquiryPayload): Promise<EnquiryResult> {
  if (!ENQUIRY_ENDPOINT) return "not-configured";

  const res = await fetch(ENQUIRY_ENDPOINT, {
    method: "POST",
    headers: { "Content-Type": "application/json", Accept: "application/json" },
    body: JSON.stringify(payload),
  });
  if (!res.ok) throw new Error(`Enquiry endpoint responded ${res.status}`);
  return "sent";
}
