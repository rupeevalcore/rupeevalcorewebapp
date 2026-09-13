import { NextResponse } from "next/server";
import nodemailer from "nodemailer";

// In-memory rate limiting: Max 10 submissions per IP every 10 minutes
const rateLimitMap = new Map<string, { count: number; resetTime: number }>();
const RATE_LIMIT_WINDOW_MS = 10 * 60 * 1000; // 10 minutes
const MAX_REQUESTS_PER_WINDOW = process.env.NODE_ENV === "development" ? 50 : 10;

const MAX_FILE_SIZE = 10 * 1024 * 1024; // 10 MB
const ALLOWED_EXTENSIONS = ["pdf", "doc", "docx"];
const DISALLOWED_EXTENSIONS = [
  "exe", "js", "ts", "html", "htm", "php", "sh", "bat", "cmd",
  "zip", "rar", "tar", "gz", "vbs", "py", "jar", "msi", "bin",
  "apk", "com", "scr", "pif"
];

function checkRateLimit(ip: string): boolean {
  const now = Date.now();
  const record = rateLimitMap.get(ip);

  if (!record || now > record.resetTime) {
    rateLimitMap.set(ip, { count: 1, resetTime: now + RATE_LIMIT_WINDOW_MS });
    return true;
  }

  if (record.count >= MAX_REQUESTS_PER_WINDOW) {
    return false;
  }

  record.count += 1;
  return true;
}

/**
 * Validate authentic magic bytes to prevent renamed malicious payloads
 */
function validateFileMagicBytes(buffer: Buffer, extension: string): boolean {
  if (buffer.length < 4) return false;

  if (extension === "pdf") {
    // PDF magic bytes: %PDF- (0x25, 0x50, 0x44, 0x46, 0x2D)
    return (
      buffer[0] === 0x25 &&
      buffer[1] === 0x50 &&
      buffer[2] === 0x44 &&
      buffer[3] === 0x46
    );
  }

  if (extension === "docx") {
    // DOCX (ZIP archive): PK.. (0x50, 0x4B, 0x03, 0x04)
    return (
      buffer[0] === 0x50 &&
      buffer[1] === 0x4B &&
      (buffer[2] === 0x03 || buffer[2] === 0x05 || buffer[2] === 0x07) &&
      (buffer[3] === 0x04 || buffer[3] === 0x06 || buffer[3] === 0x08)
    );
  }

  if (extension === "doc") {
    // Legacy DOC (Compound File / OLE2): 0xD0, 0xCF, 0x11, 0xE0, 0xA1, 0xB1, 0x1A, 0xE1
    if (buffer.length >= 8) {
      return (
        buffer[0] === 0xd0 &&
        buffer[1] === 0xcf &&
        buffer[2] === 0x11 &&
        buffer[3] === 0xe0 &&
        buffer[4] === 0xa1 &&
        buffer[5] === 0xb1 &&
        buffer[6] === 0x1a &&
        buffer[7] === 0xe1
      );
    }
  }

  return false;
}

/**
 * Sanitize filename for safe email attachment delivery
 */
function sanitizeAttachmentFilename(candidateName: string, originalName: string, ext: string): string {
  const safeName = candidateName
    .trim()
    .replace(/[^a-zA-Z0-9_-]/g, "_")
    .replace(/_+/g, "_");

  const fallbackBase = originalName
    .replace(/\.[^/.]+$/, "")
    .replace(/[^a-zA-Z0-9_-]/g, "_")
    .slice(0, 30);

  const prefix = safeName.length > 0 ? safeName : fallbackBase;
  return `${prefix}_Resume.${ext}`;
}

export async function POST(request: Request) {
  try {
    // 1. IP Rate Limiting
    const forwardedFor = request.headers.get("x-forwarded-for");
    const clientIp = forwardedFor ? forwardedFor.split(",")[0].trim() : "127.0.0.1";

    if (!checkRateLimit(clientIp)) {
      return NextResponse.json(
        { error: "Too many application attempts. Please wait a few minutes before trying again." },
        { status: 429 }
      );
    }

    // 2. Parse Multipart Form Data
    const formData = await request.formData();

    // Honeypot spam trap check
    const honeypot = formData.get("website_url");
    if (honeypot && typeof honeypot === "string" && honeypot.trim().length > 0) {
      console.warn(`[CAREERS] Honeypot triggered from IP: ${clientIp}`);
      // Return 200 to silent-drop bot submission without giving clues
      return NextResponse.json({ success: true, message: "Application submitted successfully." });
    }

    const name = String(formData.get("name") || "").trim();
    const email = String(formData.get("email") || "").trim().toLowerCase();
    const phone = String(formData.get("phone") || "").trim();
    const role = String(formData.get("role") || "").trim();
    const education = String(formData.get("education") || "").trim();
    const experience = String(formData.get("experience") || "").trim();
    const location = String(formData.get("location") || "").trim();
    const introduction = String(formData.get("introduction") || "").trim();
    const resumeFile = formData.get("resume") as File | null;

    // 3. Strict Server-Side Validation
    if (!name || name.length < 2) {
      return NextResponse.json({ error: "Please enter your full name." }, { status: 400 });
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!email || !emailRegex.test(email)) {
      return NextResponse.json({ error: "Please enter a valid email address." }, { status: 400 });
    }

    const cleanedPhone = phone.replace(/[^0-9]/g, "");
    if (!cleanedPhone || cleanedPhone.length < 8 || cleanedPhone.length > 15) {
      return NextResponse.json({ error: "Please enter a valid phone or WhatsApp number." }, { status: 400 });
    }

    if (!role) {
      return NextResponse.json({ error: "Please select an application role." }, { status: 400 });
    }

    const validRoles = ["Finance Trainer", "Finance Intern", "Financial Literacy Intern"];
    const isRoleValid = validRoles.some((r) => role.toLowerCase().includes(r.toLowerCase()));
    if (!isRoleValid) {
      return NextResponse.json({ error: "Please select an approved role option." }, { status: 400 });
    }

    if (!education) {
      return NextResponse.json({ error: "Please provide your education or qualification." }, { status: 400 });
    }

    if (!experience) {
      return NextResponse.json({ error: "Please select your experience level." }, { status: 400 });
    }

    if (!location) {
      return NextResponse.json({ error: "Please enter your current location." }, { status: 400 });
    }

    // 4. Resume File Validation
    if (!resumeFile || typeof resumeFile === "string" || resumeFile.size === 0) {
      return NextResponse.json({ error: "Please upload your resume." }, { status: 400 });
    }

    if (resumeFile.size > MAX_FILE_SIZE) {
      return NextResponse.json(
        { error: "Resume file size exceeds the 10 MB limit. Please compress or optimize your document." },
        { status: 400 }
      );
    }

    const originalFilename = resumeFile.name || "resume.pdf";
    const extensionParts = originalFilename.split(".");
    const rawExt = extensionParts.length > 1 ? extensionParts.pop()?.toLowerCase() || "" : "";

    // Reject explicitly forbidden extensions
    if (DISALLOWED_EXTENSIONS.includes(rawExt)) {
      return NextResponse.json(
        { error: "Unsupported file type. Please upload a PDF, DOC, or DOCX document." },
        { status: 400 }
      );
    }

    if (!ALLOWED_EXTENSIONS.includes(rawExt)) {
      return NextResponse.json(
        { error: "Please upload your resume in PDF, DOC, or DOCX format." },
        { status: 400 }
      );
    }

    // Read file array buffer in memory
    const arrayBuffer = await resumeFile.arrayBuffer();
    const fileBuffer = Buffer.from(arrayBuffer);

    // Validate magic bytes against claimed extension
    if (!validateFileMagicBytes(fileBuffer, rawExt)) {
      return NextResponse.json(
        { error: "The file content does not match an authentic PDF or Word document." },
        { status: 400 }
      );
    }

    // 5. Sanitize Attachment Filename & Base64 Encode
    const attachmentFilename = sanitizeAttachmentFilename(name, originalFilename, rawExt);
    const base64Attachment = fileBuffer.toString("base64");

    // 6. Format Email Subject & Body
    let formattedRoleTitle = "Finance Trainer";
    if (role.toLowerCase().includes("intern")) {
      formattedRoleTitle = "Finance Intern";
    }

    // Subject requirement: New Careers Application – Finance Trainer – [Candidate Name]
    const emailSubject = `New Careers Application – ${formattedRoleTitle} – ${name}`;

    const emailHtml = `
      <div style="font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Helvetica, Arial, sans-serif; padding: 24px; color: #1E293B; line-height: 1.6; max-width: 640px; margin: 0 auto; border: 1px solid #E2E8F0; border-radius: 12px; background-color: #FFFFFF;">
        <div style="border-bottom: 3px solid #C4922A; padding-bottom: 12px; margin-bottom: 20px;">
          <h2 style="color: #071A35; margin: 0 0 6px 0; font-size: 22px; font-weight: 800;">New RupeeValcore Career Application</h2>
          <p style="margin: 0; color: #64748B; font-size: 14px;">Submitted via online careers portal</p>
        </div>

        <table style="width: 100%; border-collapse: collapse; margin-bottom: 20px; font-size: 14px;">
          <tr>
            <td style="padding: 10px 0; color: #64748B; width: 170px; font-weight: 600; border-bottom: 1px solid #F1F5F9;">Selected Job Role:</td>
            <td style="padding: 10px 0; color: #071A35; font-weight: 700; font-size: 15px; border-bottom: 1px solid #F1F5F9;">${role}</td>
          </tr>
          <tr>
            <td style="padding: 10px 0; color: #64748B; font-weight: 600; border-bottom: 1px solid #F1F5F9;">Candidate Full Name:</td>
            <td style="padding: 10px 0; color: #0F172A; font-weight: 700; font-size: 15px; border-bottom: 1px solid #F1F5F9;">${name}</td>
          </tr>
          <tr>
            <td style="padding: 10px 0; color: #64748B; font-weight: 600; border-bottom: 1px solid #F1F5F9;">Email Address:</td>
            <td style="padding: 10px 0; color: #0F172A; border-bottom: 1px solid #F1F5F9;"><a href="mailto:${email}" style="color: #0284C7; text-decoration: none; font-weight: 600;">${email}</a></td>
          </tr>
          <tr>
            <td style="padding: 10px 0; color: #64748B; font-weight: 600; border-bottom: 1px solid #F1F5F9;">Phone / WhatsApp:</td>
            <td style="padding: 10px 0; color: #0F172A; border-bottom: 1px solid #F1F5F9;"><a href="tel:${phone}" style="color: #0F172A; text-decoration: none; font-weight: 600;">${phone}</a></td>
          </tr>
          <tr>
            <td style="padding: 10px 0; color: #64748B; font-weight: 600; border-bottom: 1px solid #F1F5F9;">Current Location:</td>
            <td style="padding: 10px 0; color: #0F172A; border-bottom: 1px solid #F1F5F9;">${location}</td>
          </tr>
          <tr>
            <td style="padding: 10px 0; color: #64748B; font-weight: 600; border-bottom: 1px solid #F1F5F9;">Education &amp; Qualifications:</td>
            <td style="padding: 10px 0; color: #0F172A; border-bottom: 1px solid #F1F5F9;">${education}</td>
          </tr>
          <tr>
            <td style="padding: 10px 0; color: #64748B; font-weight: 600; border-bottom: 1px solid #F1F5F9;">Relevant Experience:</td>
            <td style="padding: 10px 0; color: #0F172A; border-bottom: 1px solid #F1F5F9;">${experience}</td>
          </tr>
          <tr>
            <td style="padding: 10px 0; color: #64748B; font-weight: 600;">Resume Attachment:</td>
            <td style="padding: 10px 0; color: #059669; font-weight: 700;">📎 ${attachmentFilename} (${(resumeFile.size / 1024).toFixed(1)} KB)</td>
          </tr>
        </table>

        ${
          introduction
            ? `
        <div style="background-color: #F8FAFC; border-left: 4px solid #C4922A; padding: 16px; border-radius: 6px; margin-bottom: 24px;">
          <div style="font-size: 12px; font-weight: 700; text-transform: uppercase; color: #64748B; margin-bottom: 6px; letter-spacing: 0.5px;">Short Introduction / Why RupeeValcore:</div>
          <div style="font-size: 14px; color: #334155; line-height: 1.6; white-space: pre-wrap;">${introduction.replace(/</g, "&lt;").replace(/>/g, "&gt;")}</div>
        </div>
        `
            : ""
        }

        <div style="border-top: 1px solid #E2E8F0; padding-top: 16px; font-size: 12px; color: #94A3B8;">
          <p style="margin: 0 0 4px 0;">This email was sent automatically with the candidate's resume attached directly from the RupeeValcore recruitment portal.</p>
          <p style="margin: 0;">No permanent resume storage was used; the attachment was processed strictly in transient server memory.</p>
        </div>
      </div>
    `;

    // 7. Destination and Provider Configuration
    const recipientEmail = process.env.CAREERS_TO_EMAIL || process.env.CONTACT_EMAIL || "contactrupeevalcore@gmail.com";
    const senderEmail = process.env.CAREERS_FROM_EMAIL || "RupeeValcore Recruitment <onboarding@resend.dev>";
    const resendApiKey = process.env.RESEND_API_KEY ? process.env.RESEND_API_KEY.trim() : null;
    const gmailAppPassword = process.env.GMAIL_APP_PASSWORD ? process.env.GMAIL_APP_PASSWORD.trim() : null;
    const smtpPass = process.env.SMTP_PASS ? process.env.SMTP_PASS.trim() : null;

    console.log(`[CAREERS] Processing application for "${formattedRoleTitle}" with attachment "${attachmentFilename}" (${(resumeFile.size / 1024).toFixed(1)} KB) to ${recipientEmail}`);

    let emailSent = false;
    let messageId = "";

    // OPTION A: Resend API (Primary)
    if (resendApiKey) {
      console.log(`[CAREERS] Attempting transmission via Resend API to ${recipientEmail}...`);
      const resendResponse = await fetch("https://api.resend.com/emails", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${resendApiKey}`,
        },
        body: JSON.stringify({
          from: senderEmail,
          to: [recipientEmail],
          reply_to: email,
          subject: emailSubject,
          html: emailHtml,
          attachments: [
            {
              filename: attachmentFilename,
              content: base64Attachment,
            },
          ],
        }),
      });

      if (!resendResponse.ok) {
        const errorText = await resendResponse.text();
        console.error("[CAREERS] Resend transmission failed:", resendResponse.status, errorText);
        return NextResponse.json(
          { error: "Unable to submit your application right now. Please try again." },
          { status: 502 }
        );
      }

      const resendData = await resendResponse.json();
      emailSent = true;
      messageId = resendData?.id || "resend-ok";
      console.log(`[CAREERS] Email delivered successfully via Resend. Message ID: ${messageId}`);
    }
    // OPTION B: Direct SMTP / Gmail (Fallback if Gmail App Password configured)
    else if (gmailAppPassword || smtpPass) {
      console.log(`[CAREERS] Attempting transmission via SMTP/Gmail to ${recipientEmail}...`);
      const smtpHost = process.env.SMTP_HOST || "smtp.gmail.com";
      const smtpPort = Number(process.env.SMTP_PORT || 465);
      const smtpUser = process.env.SMTP_USER || recipientEmail;
      const smtpPassword = gmailAppPassword || smtpPass || "";

      const transporter = nodemailer.createTransport({
        host: smtpHost,
        port: smtpPort,
        secure: smtpPort === 465,
        auth: {
          user: smtpUser,
          pass: smtpPassword,
        },
      });

      const mailOptions = {
        from: `"RupeeValcore Careers" <${smtpUser}>`,
        to: recipientEmail,
        replyTo: email,
        subject: emailSubject,
        html: emailHtml,
        attachments: [
          {
            filename: attachmentFilename,
            content: fileBuffer,
          },
        ],
      };

      const info = await transporter.sendMail(mailOptions);
      emailSent = true;
      messageId = info.messageId || "smtp-ok";
      console.log(`[CAREERS] Email delivered successfully via SMTP. Message ID: ${messageId}`);
    }
    // STRICT FAILSAFE: Neither Resend nor SMTP configured
    else {
      console.error("[CAREERS] Email dispatch failed: No email credentials configured (neither RESEND_API_KEY nor GMAIL_APP_PASSWORD found in .env.local).");
      return NextResponse.json(
        { error: "Unable to submit your application right now. Please try again or contact us through WhatsApp or email." },
        { status: 503 }
      );
    }

    if (!emailSent) {
      return NextResponse.json(
        { error: "Unable to submit your application right now. Please try again." },
        { status: 502 }
      );
    }

    // 8. Success response: ONLY after confirmed server transmission
    return NextResponse.json({
      success: true,
      message: "Your application has been received successfully.",
      messageId,
    });
  } catch (err: unknown) {
    console.error("[CAREERS] Unexpected processing error:", err);
    return NextResponse.json(
      { error: "Unable to submit your application right now. Please try again." },
      { status: 500 }
    );
  }
}
