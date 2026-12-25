import type { ApplicationInput } from "@/lib/validation/application";
import type { EnquiryInput } from "@/lib/validation/enquiry";
import type { ReviewInput } from "@/lib/validation/review";
import { siteConfig } from "@/lib/site";

import type { OutgoingEmail } from "./resend";

const INK = "#1E1B18";
const MUTED = "#6B645C";
const PLUM = "#5C3D4E";
const STONE = "#E8E2D9";
const ALABASTER = "#FAF8F5";

function escapeHtml(value: string): string {
  return value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

function shell(title: string, intro: string, body: string, footer: string): string {
  return `<!doctype html>
<html lang="en"><body style="margin:0;padding:0;background:${ALABASTER};">
<table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="background:${ALABASTER};padding:32px 16px;">
  <tr><td align="center">
    <table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="max-width:600px;background:#ffffff;border:1px solid ${STONE};">
      <tr><td style="padding:28px 32px 8px 32px;font-family:Georgia,'Times New Roman',serif;">
        <p style="margin:0;font-size:11px;letter-spacing:0.22em;text-transform:uppercase;color:${PLUM};">
          Velvet Pixie Cattery
        </p>
        <h1 style="margin:14px 0 0 0;font-size:26px;line-height:1.25;color:${INK};font-weight:400;">${escapeHtml(title)}</h1>
        <p style="margin:12px 0 0 0;font-family:Helvetica,Arial,sans-serif;font-size:15px;line-height:1.6;color:${MUTED};">
          ${intro}
        </p>
      </td></tr>
      <tr><td style="padding:20px 32px 28px 32px;font-family:Helvetica,Arial,sans-serif;font-size:15px;line-height:1.65;color:${INK};">
        ${body}
      </td></tr>
      <tr><td style="padding:18px 32px;border-top:1px solid ${STONE};font-family:Helvetica,Arial,sans-serif;font-size:12px;line-height:1.6;color:${MUTED};">
        ${footer}
      </td></tr>
    </table>
  </td></tr>
</table>
</body></html>`;
}

function rows(entries: [string, string | undefined][]): string {
  return `<table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="border-collapse:collapse;margin:8px 0 0 0;">
    ${entries
      .filter(([, value]) => value)
      .map(
        ([label, value]) => `<tr>
        <td style="padding:8px 0;border-bottom:1px solid ${STONE};font-size:11px;letter-spacing:0.14em;text-transform:uppercase;color:${MUTED};width:38%;vertical-align:top;">${escapeHtml(label)}</td>
        <td style="padding:8px 0;border-bottom:1px solid ${STONE};font-size:15px;color:${INK};vertical-align:top;">${escapeHtml(value ?? "")}</td>
      </tr>`,
      )
      .join("")}
  </table>`;
}

function yesNo(value: boolean | undefined): string {
  if (value === undefined) return "";
  return value ? "Yes" : "No";
}

const timelineLabels: Record<string, string> = {
  asap: "As soon as a match is available",
  "3-6-months": "3–6 months",
  "6-12-months": "6–12 months",
  flexible: "Flexible",
};

const breedLabels: Record<string, string> = {
  "devon-rex": "Devon Rex",
  sphynx: "Sphynx",
  either: "Either breed",
};

const homeLabels: Record<string, string> = {
  own: "Own home",
  rent: "Renting",
  other: "Other arrangement",
};

export function applicationConfirmation(application: ApplicationInput): OutgoingEmail {
  const name = application.applicantName.split(" ")[0] ?? "there";

  return {
    from: `Velvet Pixie <${siteConfig.emails.adoptions}>`,
    to: [application.email],
    replyTo: siteConfig.emails.adoptions,
    subject: "Your kitten application — Velvet Pixie Cattery",
    text: `Hi ${name},

Thank you for applying. Your application is with us and will be read by a person, not sorted by a filter.

What happens next
1. We read every answer. Usually within three business days.
2. If it is a fit, we reply with the details of the kittens and litters that match.
3. You receive the contract and the health guarantee to review before any reservation is discussed.

Nothing is owed to submit this form, and no payment is ever requested from a social media account.

If you need to add anything, reply to this email or write to ${siteConfig.emails.adoptions}.

Velvet Pixie Cattery
Tampa, Florida
${siteConfig.url}`,
    html: shell(
      `Thank you, ${name}.`,
      "Your application is with us and will be read by a person, not sorted by a filter. Usually within three business days.",
      `<p style="margin:0 0 6px 0;font-size:11px;letter-spacing:0.16em;text-transform:uppercase;color:${MUTED};">What happens next</p>
       <ol style="margin:0;padding-left:20px;">
         <li style="margin:8px 0;">We read every answer, usually within three business days.</li>
         <li style="margin:8px 0;">If it is a fit, we reply with the kittens and litters that match.</li>
         <li style="margin:8px 0;">You receive the contract and health guarantee before any reservation is discussed.</li>
       </ol>
       <p style="margin:18px 0 0 0;">Nothing is owed to submit this form, and no payment is ever requested from a social media account.</p>
       <p style="margin:14px 0 0 0;">If you need to add anything, reply to this email or write to
         <a href="mailto:${siteConfig.emails.adoptions}" style="color:${PLUM};">${siteConfig.emails.adoptions}</a>.
       </p>`,
      `Velvet Pixie Cattery · Tampa, Florida<br/><a href="${siteConfig.url}" style="color:${PLUM};">${siteConfig.domain}</a><br/>
       Only ever contact us at @${siteConfig.domain}.`,
    ),
  };
}

export function applicationNotification(
  application: ApplicationInput,
  meta: { reference: string; kittenSlug?: string },
): OutgoingEmail {
  const detail = rows([
    ["Reference", meta.reference],
    ["Name", application.applicantName],
    ["Email", application.email],
    ["Phone", application.phone || undefined],
    ["Location", application.location],
    ["Home", application.homeType ? homeLabels[application.homeType] : undefined],
    ["Landlord approval", yesNo(application.landlordApproval)],
    ["Household", application.householdMembers || undefined],
    ["Other pets", yesNo(application.hasOtherPets)],
    ["Other pets detail", application.otherPetsDetails || undefined],
    ["Vet reference", application.vetReference || undefined],
    ["Breed preference", breedLabels[application.breedPreference]],
    ["Kitten requested", application.kittenPreference || meta.kittenSlug || "Waitlist"],
    ["Timeline", application.timeline ? timelineLabels[application.timeline] : undefined],
    ["Breeding rights", application.breedingRights ? "Interested" : "Pet placement"],
    ["Referral", application.referralSource || undefined],
  ]);

  const agreements = rows([
    ["Indoor only", yesNo(application.indoorOnlyAgreement)],
    ["No declaw", yesNo(application.noDeclawAgreement)],
    ["Spay / neuter", yesNo(application.spayNeuterAgreement)],
    ["72-hour vet exam", yesNo(application.vetExamAgreement)],
    ["Lifetime return", yesNo(application.lifetimeReturnAgreement)],
  ]);

  return {
    from: `Velvet Pixie Applications <${siteConfig.emails.adoptions}>`,
    to: [siteConfig.emails.adoptions],
    replyTo: application.email,
    subject: `New kitten application — ${application.applicantName} (${meta.reference})`,
    text: `New application ${meta.reference}

Name: ${application.applicantName}
Email: ${application.email}
Phone: ${application.phone || "—"}
Location: ${application.location}
Home: ${application.homeType ? homeLabels[application.homeType] : "—"}
Household: ${application.householdMembers || "—"}
Other pets: ${application.hasOtherPets ? application.otherPetsDetails || "Yes" : "No"}
Vet: ${application.vetReference || "—"}
Breed preference: ${breedLabels[application.breedPreference]}
Kitten requested: ${application.kittenPreference || meta.kittenSlug || "Waitlist"}
Timeline: ${application.timeline ? timelineLabels[application.timeline] : "—"}
Breeding rights: ${application.breedingRights ? "Interested" : "Pet placement"}
Referral: ${application.referralSource || "—"}

Experience
${application.breedExperience || "—"}

Message
${application.message || "—"}

Agreements: indoor ${yesNo(application.indoorOnlyAgreement)} · no declaw ${yesNo(
      application.noDeclawAgreement,
    )} · spay/neuter ${yesNo(application.spayNeuterAgreement)} · 72h vet ${yesNo(
      application.vetExamAgreement,
    )} · lifetime return ${yesNo(application.lifetimeReturnAgreement)}`,
    html: shell(
      "New kitten application",
      `Reference <strong>${escapeHtml(meta.reference)}</strong>. Reply to this email to answer ${escapeHtml(
        application.applicantName,
      )} directly.`,
      `${detail}
       <p style="margin:22px 0 6px 0;font-size:11px;letter-spacing:0.16em;text-transform:uppercase;color:${MUTED};">Experience</p>
       <p style="margin:0;white-space:pre-wrap;">${escapeHtml(application.breedExperience || "—")}</p>
       <p style="margin:22px 0 6px 0;font-size:11px;letter-spacing:0.16em;text-transform:uppercase;color:${MUTED};">Message</p>
       <p style="margin:0;white-space:pre-wrap;">${escapeHtml(application.message || "—")}</p>
       <p style="margin:22px 0 6px 0;font-size:11px;letter-spacing:0.16em;text-transform:uppercase;color:${MUTED};">Agreements</p>
       ${agreements}`,
      `Sent from the /apply form. The applicant agreed to indoor-only, no declaw, spay/neuter at six months, a 72-hour vet exam and lifetime return.`,
    ),
  };
}

const topicLabels: Record<string, string> = {
  general: "General question",
  kitten: "Kitten availability",
  health: "Health & records",
  press: "Press",
  "existing-adopter": "Existing adopter",
};

const deliveryLabels: Record<string, string> = {
  pickup: "Pickup in Tampa",
  "flight-nanny": "Flight nanny (in-cabin)",
  unsure: "Not decided yet",
};

export function enquiryNotification(enquiry: EnquiryInput): OutgoingEmail {
  return {
    from: `Velvet Pixie Enquiries <${siteConfig.emails.hello}>`,
    to: [siteConfig.emails.hello],
    replyTo: enquiry.email,
    subject: `Enquiry — ${topicLabels[enquiry.topic] ?? "General"} — ${enquiry.name}`,
    text: `${enquiry.name} <${enquiry.email}>

Topic: ${topicLabels[enquiry.topic] ?? enquiry.topic}
Delivery preference: ${enquiry.deliveryPreference ? deliveryLabels[enquiry.deliveryPreference] : "Not given"}

${enquiry.message}`,
    html: shell(
      "New enquiry",
      `${escapeHtml(enquiry.name)} · <a href="mailto:${escapeHtml(enquiry.email)}" style="color:${PLUM};">${escapeHtml(
        enquiry.email,
      )}</a>`,
      `${rows([
        ["Topic", topicLabels[enquiry.topic] ?? enquiry.topic],
        [
          "Delivery",
          enquiry.deliveryPreference ? deliveryLabels[enquiry.deliveryPreference] : "Not given",
        ],
      ])}
       <p style="margin:22px 0 6px 0;font-size:11px;letter-spacing:0.16em;text-transform:uppercase;color:${MUTED};">Message</p>
       <p style="margin:0;white-space:pre-wrap;">${escapeHtml(enquiry.message)}</p>`,
      `Reply directly to this email to answer the enquiry.`,
    ),
  };
}

export function enquiryConfirmation(enquiry: EnquiryInput): OutgoingEmail {
  const name = enquiry.name.split(" ")[0] ?? "there";

  return {
    from: `Velvet Pixie <${siteConfig.emails.hello}>`,
    to: [enquiry.email],
    replyTo: siteConfig.emails.hello,
    subject: "We have your message — Velvet Pixie Cattery",
    text: `Hi ${name},

Your message reached us. We answer enquiries personally, usually within two business days.

If your question is about a kitten you have already applied for, write to ${siteConfig.emails.adoptions} and quote the name of the kitten.

Velvet Pixie Cattery
Tampa, Florida
${siteConfig.url}`,
    html: shell(
      `We have your message, ${name}.`,
      "We answer enquiries personally, usually within two business days.",
      `<p style="margin:0;">If your question is about a kitten you have already applied for, write to
        <a href="mailto:${siteConfig.emails.adoptions}" style="color:${PLUM};">${siteConfig.emails.adoptions}</a>
        and quote the kitten's name.</p>`,
      `Velvet Pixie Cattery · Tampa, Florida<br/><a href="${siteConfig.url}" style="color:${PLUM};">${siteConfig.domain}</a>`,
    ),
  };
}

export function reviewNotification(review: ReviewInput, reference: string): OutgoingEmail {
  return {
    from: `Velvet Pixie Reviews <${siteConfig.emails.hello}>`,
    to: [siteConfig.emails.hello],
    replyTo: review.email,
    subject: `Review pending approval — ${review.name} (${reference})`,
    text: `${review.name} <${review.email}> · ${review.city}, ${review.state.toUpperCase()}
Kitten: ${review.kitten}
Media: ${review.format}
Reference: ${reference}

${review.quote}

Verify the adoption before publishing: the review insert has status = 'pending'.`,
    html: shell(
      "Review pending approval",
      `${escapeHtml(review.name)} · <a href="mailto:${escapeHtml(review.email)}" style="color:${PLUM};">${escapeHtml(
        review.email,
      )}</a>`,
      `${rows([
        ["Reference", reference],
        ["Location", `${review.city}, ${review.state.toUpperCase()}`],
        ["Kitten", review.kitten],
        ["Media", review.format],
      ])}
       <p style="margin:22px 0 6px 0;font-size:11px;letter-spacing:0.16em;text-transform:uppercase;color:${MUTED};">Review</p>
       <p style="margin:0;white-space:pre-wrap;">${escapeHtml(review.quote)}</p>`,
      "Stored with status = pending. Nothing is published until a person approves it.",
    ),
  };
}
