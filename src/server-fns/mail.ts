import { createServerFn } from "@tanstack/react-start";
import nodemailer from "nodemailer";

/* ------------------------------------------------------------------ */
/*  Settings (all secrets stay in environment variables)               */
/*  SMTP_USER, SMTP_PASS     existing Gmail sender                     */
/*  CONTACT_EMAIL            who receives new-lead mails               */
/*  CRM_LEAD_URL, CRM_LEAD_KEY   optional: Quilon 360 telecalling CRM  */
/* ------------------------------------------------------------------ */

const SITE = "https://www.studyinkeralam.in";
const RIASEC_URL = "https://site.quilonconsultancy.in/riasec-2026-premium-career-test/";

function getSmtp() {
  const smtpUser = process.env.SMTP_USER;
  const smtpPass = process.env.SMTP_PASS;
  const contactEmail = process.env.CONTACT_EMAIL || "info@quilonconsultancy.com";
  if (!smtpUser || !smtpPass) {
    throw new Error("Email service not configured.");
  }
  return { smtpUser, smtpPass, contactEmail };
}

function createTransporter(smtpUser: string, smtpPass: string) {
  return nodemailer.createTransport({
    service: "gmail",
    auth: { user: smtpUser, pass: smtpPass },
  });
}

/* ---------- safety helpers: nothing typed by a visitor goes into an email as raw HTML ---------- */

function esc(value: unknown): string {
  return String(value ?? "")
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

function oneLine(value: unknown, max: number): string {
  return String(value ?? "").replace(/[\r\n\t]+/g, " ").trim().slice(0, max);
}

function multiLine(value: unknown, max: number): string {
  return String(value ?? "").trim().slice(0, max);
}

function list(values: unknown, maxItems = 20, maxLen = 60): string[] {
  return Array.isArray(values)
    ? values.slice(0, maxItems).map((v) => oneLine(v, maxLen)).filter(Boolean)
    : [];
}

function cleanPhone(value: unknown): string {
  return String(value ?? "").replace(/[^\d+]/g, "").slice(0, 16);
}

function validEmail(value: string): boolean {
  return /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(value);
}

function waNumber(phone: string): string {
  const digits = phone.replace(/\D/g, "");
  if (digits.length === 10) return `91${digits}`;
  return digits;
}

/* ---------- premium email layout ---------- */

const BRAND = {
  brown: "#4a3328",
  ink: "#2b1f18",
  gold: "#c9a84c",
  ivory: "#f5f0e8",
  paper: "#faf8f4",
  muted: "#7a6a5e",
};

function layout(opts: { preheader: string; eyebrow: string; heading: string; body: string }) {
  return `<!DOCTYPE html>
<html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>${esc(opts.heading)}</title></head>
<body style="margin:0;padding:0;background:${BRAND.ivory};">
<span style="display:none;max-height:0;overflow:hidden;opacity:0;color:transparent;">${esc(opts.preheader)}</span>
<table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="background:${BRAND.ivory};padding:28px 12px;">
<tr><td align="center">
<table role="presentation" width="600" cellpadding="0" cellspacing="0" style="max-width:600px;width:100%;background:${BRAND.paper};border-radius:14px;overflow:hidden;border:1px solid rgba(74,51,40,0.12);font-family:Arial,Helvetica,sans-serif;color:${BRAND.ink};">
  <tr><td style="background:${BRAND.brown};padding:30px 36px 26px;">
    <div style="font-family:Georgia,'Times New Roman',serif;font-size:22px;font-weight:bold;color:${BRAND.ivory};letter-spacing:0.3px;">Study in Keralam</div>
    <div style="margin-top:4px;font-size:11px;letter-spacing:2.4px;text-transform:uppercase;color:${BRAND.gold};">Quilon Educational Consultancy</div>
  </td></tr>
  <tr><td style="height:4px;background:${BRAND.gold};font-size:0;line-height:0;">&nbsp;</td></tr>
  <tr><td style="padding:34px 36px 8px;">
    <div style="font-size:11px;letter-spacing:2.2px;text-transform:uppercase;color:${BRAND.gold};font-weight:bold;">${esc(opts.eyebrow)}</div>
    <h1 style="margin:10px 0 0;font-family:Georgia,'Times New Roman',serif;font-size:26px;line-height:1.25;color:${BRAND.brown};">${esc(opts.heading)}</h1>
  </td></tr>
  <tr><td style="padding:10px 36px 30px;font-size:15px;line-height:1.65;">${opts.body}</td></tr>
  <tr><td style="background:${BRAND.brown};padding:24px 36px;font-size:12px;line-height:1.7;color:rgba(245,240,232,0.78);">
    <div style="color:${BRAND.ivory};font-weight:bold;font-size:13px;">Quilon Educational Consultancy Pvt. Ltd.</div>
    <div>Branches: Ampalakara (Head Office) &middot; Kottarakara &middot; Kollam &middot; Anchal &middot; Karunagappally &middot; Adimali &middot; Trivandrum</div>
    <div style="margin-top:6px;">Call <a href="tel:+919497771392" style="color:${BRAND.gold};text-decoration:none;">9497 771 392</a> / <a href="tel:+919207774401" style="color:${BRAND.gold};text-decoration:none;">9207 774 401</a> &middot; Mon&ndash;Sat, 9:30am&ndash;6:30pm</div>
    <div style="margin-top:6px;"><a href="${SITE}" style="color:${BRAND.gold};text-decoration:none;">www.studyinkeralam.in</a></div>
  </td></tr>
</table>
<div style="margin-top:14px;font-size:11px;color:#9a8b7e;text-align:center;">Sent ${new Date().toLocaleString("en-IN", { timeZone: "Asia/Kolkata", dateStyle: "medium", timeStyle: "short" })} IST</div>
</td></tr></table>
</body></html>`;
}

function row(label: string, value: string) {
  return `<tr>
    <td style="padding:10px 0;width:170px;vertical-align:top;font-size:12px;letter-spacing:1px;text-transform:uppercase;color:${BRAND.muted};font-weight:bold;border-bottom:1px solid rgba(74,51,40,0.08);">${esc(label)}</td>
    <td style="padding:10px 0;vertical-align:top;font-size:15px;color:${BRAND.ink};border-bottom:1px solid rgba(74,51,40,0.08);">${value}</td>
  </tr>`;
}

function button(href: string, label: string, gold = true) {
  const bg = gold ? BRAND.gold : BRAND.brown;
  const fg = gold ? BRAND.ink : BRAND.ivory;
  return `<a href="${esc(href)}" style="display:inline-block;background:${bg};color:${fg};text-decoration:none;font-weight:bold;font-size:14px;padding:13px 26px;border-radius:999px;margin:4px 8px 4px 0;">${esc(label)}</a>`;
}

/* ---------- quilon 360 CRM hand-off (optional, never blocks the form) ---------- */

async function pushToCrm(lead: Record<string, unknown>): Promise<boolean> {
  const url = process.env.CRM_LEAD_URL;
  if (!url) return false;
  try {
    const key = process.env.CRM_LEAD_KEY;
    const res = await fetch(url, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        ...(key ? { Authorization: `Bearer ${key}`, "X-API-Key": key } : {}),
      },
      body: JSON.stringify(lead),
    });
    return res.ok;
  } catch (err) {
    console.error("CRM hand-off failed", err);
    return false;
  }
}

/* ------------------------------------------------------------------ */
/*  Book a consultation                                                */
/* ------------------------------------------------------------------ */

type ConsultationInput = {
  name: string;
  phone: string;
  email: string;
  studyLevel: string;
  location: string;
  districts: string[];
  fields: string[];
  institutionType: string;
  entranceCoaching: boolean;
  hostelGuidance: boolean;
  website?: string;
};

export const sendConsultation = createServerFn({ method: "POST" })
  .validator((data: ConsultationInput) => data)
  .handler(async ({ data }) => {
    // Spam trap: real visitors never see or fill this hidden field.
    if (oneLine(data.website, 100)) return { success: true };

    const name = oneLine(data.name, 100);
    const phone = cleanPhone(data.phone);
    const email = oneLine(data.email, 120).toLowerCase();

    if (!name || !phone || !email) {
      throw new Error("Name, phone, and email are required.");
    }
    if (phone.replace(/\D/g, "").length < 7) {
      throw new Error("Please enter a valid phone number.");
    }
    if (!validEmail(email)) {
      throw new Error("Please enter a valid email address.");
    }

    const studyLevel = oneLine(data.studyLevel, 80);
    const location = oneLine(data.location, 100);
    const districts = list(data.districts);
    const fields = list(data.fields);
    const institutionType = oneLine(data.institutionType, 40);
    const entranceCoaching = Boolean(data.entranceCoaching);
    const hostelGuidance = Boolean(data.hostelGuidance);

    const districtList = districts.length ? districts.join(", ") : "Not specified";
    const fieldList = fields.length ? fields.join(", ") : "Not specified";

    // 1) Hand the lead to the telecalling CRM first, so it is never lost.
    const crmOk = await pushToCrm({
      source: "studyinkeralam.in",
      form: "book-consultation",
      name,
      phone,
      email,
      study_level: studyLevel,
      location,
      districts,
      courses: fields,
      institution_type: institutionType,
      entrance_coaching: entranceCoaching,
      hostel_guidance: hostelGuidance,
      submitted_at: new Date().toISOString(),
    });

    // 2) Mail to the team
    const { smtpUser, smtpPass, contactEmail } = getSmtp();
    const transporter = createTransporter(smtpUser, smtpPass);

    const wa = `https://wa.me/${waNumber(phone)}`;
    const teamBody = `
      <p style="margin:0 0 18px;color:${BRAND.muted};">A student has just booked a free consultation. Please call within one working day.${
        crmOk ? " The lead is already in the telecalling CRM." : ""
      }</p>
      <table role="presentation" width="100%" cellpadding="0" cellspacing="0">
        ${row("Name", `<strong>${esc(name)}</strong>`)}
        ${row("Phone", `<a href="tel:${esc(phone)}" style="color:${BRAND.brown};font-weight:bold;text-decoration:none;">${esc(phone)}</a>`)}
        ${row("Email", `<a href="mailto:${esc(email)}" style="color:${BRAND.brown};text-decoration:none;">${esc(email)}</a>`)}
        ${row("Study level", esc(studyLevel || "Not specified"))}
        ${row("Lives in", esc(location || "Not specified"))}
        ${row("Districts", esc(districtList))}
        ${row("Courses", esc(fieldList))}
        ${row("Institution type", esc(institutionType || "No preference"))}
        ${row("Entrance coaching", entranceCoaching ? "Yes" : "No")}
        ${row("Hostel guidance", hostelGuidance ? "Yes" : "No")}
      </table>
      <div style="margin-top:22px;">${button(`tel:${phone}`, "Call now")}${button(wa, "WhatsApp", false)}</div>`;

    const mails: Promise<unknown>[] = [
      transporter.sendMail({
        from: `"Study in Keralam" <${smtpUser}>`,
        to: contactEmail,
        bcc: process.env.OWNER_BCC || "sunil2balan@gmail.com",
        replyTo: email,
        subject: `New consultation booking — ${name}`,
        text: `New consultation booking from ${name}\n\nPhone: ${phone}\nEmail: ${email}\nStudy level: ${studyLevel}\nLocation: ${location}\nDistricts: ${districtList}\nCourses: ${fieldList}\nInstitution type: ${institutionType}\nEntrance coaching: ${entranceCoaching ? "Yes" : "No"}\nHostel guidance: ${hostelGuidance ? "Yes" : "No"}`,
        html: layout({
          preheader: `${name} · ${phone}`,
          eyebrow: "New lead",
          heading: "New consultation booking",
          body: teamBody,
        }),
      }),
    ];

    // 3) Confirmation mail to the student
    const firstName = name.split(" ")[0] || name;
    const studentBody = `
      <p style="margin:0 0 14px;">Dear ${esc(firstName)},</p>
      <p style="margin:0 0 14px;">Thank you for choosing <strong>Study in Keralam</strong>. We have received your request for a free consultation, and one of our admission counsellors will call you on <strong>${esc(phone)}</strong> within one working day.</p>
      <p style="margin:0 0 8px;font-weight:bold;color:${BRAND.brown};">What happens next</p>
      <table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="font-size:14px;">
        <tr><td style="padding:6px 0;"><strong style="color:${BRAND.gold};">1.</strong>&nbsp; A counsellor calls you to understand your goals, marks and budget.</td></tr>
        <tr><td style="padding:6px 0;"><strong style="color:${BRAND.gold};">2.</strong>&nbsp; We shortlist suitable Kerala colleges with fees, hostel and placements.</td></tr>
        <tr><td style="padding:6px 0;"><strong style="color:${BRAND.gold};">3.</strong>&nbsp; We help with documents, applications and deadlines until you are admitted.</td></tr>
      </table>
      <div style="margin:24px 0 0;padding:18px 20px;background:${BRAND.ivory};border-left:4px solid ${BRAND.gold};border-radius:6px;">
        <p style="margin:0 0 6px;font-weight:bold;color:${BRAND.brown};font-family:'Noto Sans Malayalam',Arial,sans-serif;">ഏത് കോഴ്സ് എടുക്കണം എന്ന് ഉറപ്പില്ലേ? 10 മിനിറ്റിൽ നിങ്ങൾക്ക് ചേരുന്ന കരിയർ കണ്ടെത്താം.</p>
        <p style="margin:0 0 12px;font-size:13px;color:${BRAND.muted};">Not sure which course fits you? Find your best-fit career in 10 minutes.</p>
        ${button(RIASEC_URL, "Take the Career Test")}
      </div>
      <p style="margin:22px 0 0;font-size:13px;color:${BRAND.muted};">Need us sooner? Call <a href="tel:+919497771392" style="color:${BRAND.brown};font-weight:bold;text-decoration:none;">9497 771 392</a> or message us on <a href="https://wa.me/919207774401" style="color:${BRAND.brown};font-weight:bold;text-decoration:none;">WhatsApp</a>.</p>`;

    mails.push(
      transporter.sendMail({
        from: `"Study in Keralam" <${smtpUser}>`,
        to: email,
        bcc: process.env.OWNER_BCC || "sunil2balan@gmail.com",
        replyTo: contactEmail,
        subject: "We received your request — Study in Keralam",
        text: `Dear ${firstName},\n\nThank you for choosing Study in Keralam. We have received your request and a counsellor will call you on ${phone} within one working day.\n\nNot sure which course fits you? Take the 10-minute career test: ${RIASEC_URL}\n\nQuilon Educational Consultancy\n9497 771 392 / 9207 774 401\n${SITE}`,
        html: layout({
          preheader: "A counsellor will call you within one working day.",
          eyebrow: "Request received",
          heading: "Thank you — we will call you soon",
          body: studentBody,
        }),
      }),
    );

    const results = await Promise.allSettled(mails);
    const teamMailOk = results[0]?.status === "fulfilled";
    if (!teamMailOk && !crmOk) {
      console.error("Consultation mail failed", results[0]);
      throw new Error("We could not send your request. Please call 9497 771 392.");
    }

    return { success: true };
  });

/* ------------------------------------------------------------------ */
/*  Contact form                                                       */
/* ------------------------------------------------------------------ */

type ContactInput = {
  name: string;
  email: string;
  phone: string;
  message: string;
  website?: string;
};

export const sendContact = createServerFn({ method: "POST" })
  .validator((data: ContactInput) => data)
  .handler(async ({ data }) => {
    // Spam trap: real visitors never see or fill this hidden field.
    if (oneLine(data.website, 100)) return { success: true };

    const name = oneLine(data.name, 100);
    const email = oneLine(data.email, 120).toLowerCase();
    const phone = cleanPhone(data.phone);
    const message = multiLine(data.message, 2000);

    if (!name || !email || !message || phone.replace(/[^0-9]/g, "").length < 7) {
      throw new Error("Name, email, phone number and message are required.");
    }
    if (!validEmail(email)) {
      throw new Error("Please enter a valid email address.");
    }

    const crmOk = phone
      ? await pushToCrm({
          source: "studyinkeralam.in",
          form: "contact",
          name,
          phone,
          email,
          message,
          submitted_at: new Date().toISOString(),
        })
      : false;

    const { smtpUser, smtpPass, contactEmail } = getSmtp();
    const transporter = createTransporter(smtpUser, smtpPass);

    const body = `
      <table role="presentation" width="100%" cellpadding="0" cellspacing="0">
        ${row("Name", `<strong>${esc(name)}</strong>`)}
        ${row("Email", `<a href="mailto:${esc(email)}" style="color:${BRAND.brown};text-decoration:none;">${esc(email)}</a>`)}
        ${row("Phone", phone ? `<a href="tel:${esc(phone)}" style="color:${BRAND.brown};font-weight:bold;text-decoration:none;">${esc(phone)}</a>` : "Not provided")}
        ${row("Message", `<div style="white-space:pre-wrap;">${esc(message)}</div>`)}
      </table>
      <div style="margin-top:22px;">${button(`mailto:${email}`, "Reply by email")}${
        phone ? button(`tel:${phone}`, "Call", false) : ""
      }</div>`;

    const firstName = name.split(" ")[0] || name;
    const studentBody = `
      <p style="margin:0 0 14px;">Dear ${esc(firstName)},</p>
      <p style="margin:0 0 14px;">Thank you for writing to <strong>Study in Keralam</strong>. We have received your message, and one of our admission counsellors will contact you within one working day.</p>
      <p style="margin:0 0 14px;color:${BRAND.brown};font-family:'Noto Sans Malayalam',Arial,sans-serif;">നിങ്ങളുടെ അന്വേഷണം ലഭിച്ചു. ഞങ്ങളുടെ കൗൺസിലർ നിങ്ങളെ ബന്ധപ്പെടും.</p>
      <div style="margin:22px 0 0;">${button(`${SITE}/book-consultation`, "Book a free consultation")}${button("https://wa.me/919207774401", "WhatsApp us", false)}</div>
      <p style="margin:22px 0 0;font-size:13px;color:${BRAND.muted};">Need us sooner? Call <a href="tel:+919497771392" style="color:${BRAND.brown};font-weight:bold;text-decoration:none;">9497 771 392</a>.</p>`;

    const ownerMail = await Promise.allSettled([
      transporter.sendMail({
        from: `"Study in Keralam" <${smtpUser}>`,
        to: contactEmail,
        bcc: process.env.OWNER_BCC || "sunil2balan@gmail.com",
        replyTo: email,
        subject: `New enquiry — ${name}`,
        text: `New enquiry from ${name}\n\nEmail: ${email}\nPhone: ${phone || "Not provided"}\n\nMessage:\n${message}`,
        html: layout({
          preheader: `${name} · ${email}`,
          eyebrow: "Contact form",
          heading: "New enquiry",
          body,
        }),
      }),
      transporter.sendMail({
        from: `"Study in Keralam" <${smtpUser}>`,
        to: email,
        bcc: process.env.OWNER_BCC || "sunil2balan@gmail.com",
        replyTo: contactEmail,
        subject: "We received your message | Study in Keralam",
        text: `Dear ${firstName},\n\nThank you for writing to Study in Keralam. We have received your message and a counsellor will contact you within one working day.\n\nQuilon Educational Consultancy\n9497 771 392 / 9207 774 401\n${SITE}`,
        html: layout({
          preheader: "A counsellor will contact you within one working day.",
          eyebrow: "Message received",
          heading: "Thank you, we will contact you soon",
          body: studentBody,
        }),
      }),
    ]);

    if (ownerMail[0].status !== "fulfilled" && !crmOk) {
      console.error("Contact mail failed", ownerMail[0]);
      throw new Error("We could not send your message. Please call 9497 771 392.");
    }

    return { success: true };
  });
