import { NextResponse } from "next/server";
import nodemailer from "nodemailer";

import { assertRequest, readLimited, readResponseJson, makeLimiter, InputError, escapeHtml, validEmail } from "@/lib/request-safety";
import { hasAcceptedPdfSignature } from "@/lib/resume-safety";
const checkRateLimit=makeLimiter(5,60);
const MAX_FILE_SIZE = 4 * 1024 * 1024;
const MAX_REQUEST_SIZE = MAX_FILE_SIZE + 128 * 1024;
const ALLOWED_EXTENSIONS = ["pdf"];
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
    assertRequest(request,"multipart/form-data");
    if(!checkRateLimit(request))return NextResponse.json({error:"Too many application attempts. Please try again later."},{status:429,headers:{"Retry-After":"600","Cache-Control":"no-store"}});
    const bytes=await readLimited(request,MAX_REQUEST_SIZE);
    let formData:FormData;
    try {formData=await new Response(bytes,{headers:{"Content-Type":request.headers.get("content-type")!}}).formData();}
    catch {throw new InputError(400,"Invalid application form. Please try again.");}
    const field=(key:string,max:number)=>{
      const entries=formData.getAll(key);
      if(entries.length>1)throw new InputError(400,"Duplicate application field.");
      const value=entries[0];
      if(value===undefined)return "";
      if(typeof value!=="string"||value.length>max||/[\u0000-\u0008\u000b\u000c\u000e-\u001f\u007f]/.test(value))throw new InputError(400,"Invalid application field.");
      return value.trim();
    };
    // Require a single text honeypot; do not accept a malformed duplicate/file.
    if(field("website_url",200)) {
      return NextResponse.json({success:true,message:"Application submitted successfully."});
    }
    const name=field("name",100),email=field("email",254).toLowerCase(),phone=field("phone",25),role=field("role",80),education=field("education",180),experience=field("experience",80),location=field("location",150),introduction=field("introduction",2000);
    if(field("consent",5)!=="true")throw new InputError(400,"Please consent to recruitment processing before submitting.");
    if(formData.getAll("resume").length!==1)throw new InputError(400,"Please select one resume.");
    const resumeFile=formData.get("resume") as File|null;

    // 3. Strict Server-Side Validation
    if (!name || name.length < 2) {
      console.warn("[CAREERS] Application validation failed: Name is too short or missing.");
      return NextResponse.json({ error: "Please enter your full name." }, { status: 400 });
    }

    if (!email || !validEmail(email)) {
      console.warn("[CAREERS] Application validation failed: Invalid email format.");
      return NextResponse.json({ error: "Please enter a valid email address." }, { status: 400 });
    }

    const cleanedPhone = phone.replace(/[^0-9]/g, "");
    if (!/^[+\d() .-]+$/.test(phone)|| !cleanedPhone || cleanedPhone.length < 8 || cleanedPhone.length > 15) {
      console.warn("[CAREERS] Application validation failed: Invalid phone digits length.");
      return NextResponse.json({ error: "Please enter a valid phone or WhatsApp number." }, { status: 400 });
    }

    if (!role) {
      return NextResponse.json({ error: "Please select an application role." }, { status: 400 });
    }

    const validRoles = ["Finance Trainer","Finance / Financial Literacy Intern","Finance Intern","Financial Literacy Intern"];
    const isRoleValid = validRoles.includes(role);
    if (!isRoleValid) {
      return NextResponse.json({ error: "Please select an approved role option." }, { status: 400 });
    }

    if (!education) {
      return NextResponse.json({ error: "Please provide your education or qualification." }, { status: 400 });
    }

    if (!["Fresher","0–1 year","1–2 years","Other relevant experience"].includes(experience)) {
      return NextResponse.json({ error: "Please select your experience level." }, { status: 400 });
    }

    if (!location) {
      return NextResponse.json({ error: "Please enter your current location." }, { status: 400 });
    }

    // 4. Resume File Validation
    if (!resumeFile || typeof resumeFile === "string" || resumeFile.size === 0) {
      console.warn("[CAREERS] Resume validation failed: No resume file payload.");
      return NextResponse.json({ error: "Please upload your resume." }, { status: 400 });
    }

    if (resumeFile.size > MAX_FILE_SIZE) {
      console.warn(`[CAREERS] Resume validation failed: File size (${(resumeFile.size / (1024 * 1024)).toFixed(1)} MB) exceeds 4 MB limit.`);
      return NextResponse.json(
        { error: "Resume file size exceeds the 4 MB limit. Please compress or optimize your document." },
        { status: 400 }
      );
    }

    const originalFilename = resumeFile.name || "resume.pdf";
    const extensionParts = originalFilename.split(".");
    const rawExt = extensionParts.length > 1 ? extensionParts.pop()?.toLowerCase() || "" : "";

    if(!ALLOWED_EXTENSIONS.includes(rawExt)||!["","application/pdf","application/octet-stream"].includes(resumeFile.type)){
      return NextResponse.json({error:"Please upload a PDF resume."},{status:400});
    }
    // Read file array buffer in memory
    const arrayBuffer = await resumeFile.arrayBuffer();
    const fileBuffer = Buffer.from(arrayBuffer);

    // Validate magic bytes against claimed extension
    if (!hasAcceptedPdfSignature(fileBuffer, rawExt)) {
      console.warn(`[CAREERS] Resume validation failed: File signature does not match claimed extension .${rawExt}`);
      return NextResponse.json(
        { error: "The file is not an accepted PDF resume. Please export a standard, unencrypted PDF without embedded files or active content." },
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
    const emailSubject = `New Careers Application – ${formattedRoleTitle} – ${name.replace(/[\r\n]/g," ")}`;

    const emailHtml = `
      <div style="font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Helvetica, Arial, sans-serif; padding: 24px; color: #1E293B; line-height: 1.6; max-width: 640px; margin: 0 auto; border: 1px solid #E2E8F0; border-radius: 12px; background-color: #FFFFFF;">
        <div style="border-bottom: 3px solid #C4922A; padding-bottom: 12px; margin-bottom: 20px;">
          <h2 style="color: #071A35; margin: 0 0 6px 0; font-size: 22px; font-weight: 800;">New RupeeValcore Career Application</h2>
          <p style="margin: 0; color: #64748B; font-size: 14px;">Submitted via online careers portal</p>
        </div>

        <table style="width: 100%; border-collapse: collapse; margin-bottom: 20px; font-size: 14px;">
          <tr>
            <td style="padding: 10px 0; color: #64748B; width: 170px; font-weight: 600; border-bottom: 1px solid #F1F5F9;">Selected Job Role:</td>
            <td style="padding: 10px 0; color: #071A35; font-weight: 700; font-size: 15px; border-bottom: 1px solid #F1F5F9;">${escapeHtml(role)}</td>
          </tr>
          <tr>
            <td style="padding: 10px 0; color: #64748B; font-weight: 600; border-bottom: 1px solid #F1F5F9;">Candidate Full Name:</td>
            <td style="padding: 10px 0; color: #0F172A; font-weight: 700; font-size: 15px; border-bottom: 1px solid #F1F5F9;">${escapeHtml(name)}</td>
          </tr>
          <tr>
            <td style="padding: 10px 0; color: #64748B; font-weight: 600; border-bottom: 1px solid #F1F5F9;">Email Address:</td>
            <td style="padding: 10px 0; color: #0F172A; border-bottom: 1px solid #F1F5F9;"><a href="mailto:${encodeURIComponent(email).replace(/%40/g,"@")}" style="color: #0284C7; text-decoration: none; font-weight: 600;">${escapeHtml(email)}</a></td>
          </tr>
          <tr>
            <td style="padding: 10px 0; color: #64748B; font-weight: 600; border-bottom: 1px solid #F1F5F9;">Phone / WhatsApp:</td>
            <td style="padding: 10px 0; color: #0F172A; border-bottom: 1px solid #F1F5F9;"><a href="tel:${phone.trim().startsWith("+")?"+":""}${cleanedPhone}" style="color: #0F172A; text-decoration: none; font-weight: 600;">${escapeHtml(phone)}</a></td>
          </tr>
          <tr>
            <td style="padding: 10px 0; color: #64748B; font-weight: 600; border-bottom: 1px solid #F1F5F9;">Current Location:</td>
            <td style="padding: 10px 0; color: #0F172A; border-bottom: 1px solid #F1F5F9;">${escapeHtml(location)}</td>
          </tr>
          <tr>
            <td style="padding: 10px 0; color: #64748B; font-weight: 600; border-bottom: 1px solid #F1F5F9;">Education &amp; Qualifications:</td>
            <td style="padding: 10px 0; color: #0F172A; border-bottom: 1px solid #F1F5F9;">${escapeHtml(education)}</td>
          </tr>
          <tr>
            <td style="padding: 10px 0; color: #64748B; font-weight: 600; border-bottom: 1px solid #F1F5F9;">Relevant Experience:</td>
            <td style="padding: 10px 0; color: #0F172A; border-bottom: 1px solid #F1F5F9;">${escapeHtml(experience)}</td>
          </tr>
          <tr>
            <td style="padding: 10px 0; color: #64748B; font-weight: 600;">Resume Attachment:</td>
            <td style="padding: 10px 0; color: #059669; font-weight: 700;">📎 ${escapeHtml(attachmentFilename)} (${(resumeFile.size / 1024).toFixed(1)} KB)</td>
          </tr>
        </table>

        ${
          introduction
            ? `
        <div style="background-color: #F8FAFC; border-left: 4px solid #C4922A; padding: 16px; border-radius: 6px; margin-bottom: 24px;">
          <div style="font-size: 12px; font-weight: 700; text-transform: uppercase; color: #64748B; margin-bottom: 6px; letter-spacing: 0.5px;">Short Introduction / Why RupeeValcore:</div>
          <div style="font-size: 14px; color: #334155; line-height: 1.6; white-space: pre-wrap;">${escapeHtml(introduction)}</div>
        </div>
        `
            : ""
        }

        <div style="border-top: 1px solid #E2E8F0; padding-top: 16px; font-size: 12px; color: #94A3B8;">
          <p style="margin: 0 0 4px 0;">This email was sent automatically with the candidate's resume attached directly from the RupeeValcore recruitment portal.</p>
          <p style="margin: 0;">The website processed this attachment in transient server memory. It is an untrusted candidate-supplied PDF and has not been malware scanned. Review it only through your organization’s approved security process.</p>
        </div>
      </div>
    `;

    // 7. Destination and Provider Configuration
    const recipientEmail = process.env.CAREERS_TO_EMAIL || process.env.CONTACT_EMAIL || "contactrupeevalcore@gmail.com";
    const senderEmail = process.env.CAREERS_FROM_EMAIL || "RupeeValcore Recruitment <onboarding@resend.dev>";
    const resendApiKey = process.env.RESEND_API_KEY ? process.env.RESEND_API_KEY.trim() : null;
    const gmailAppPassword = process.env.GMAIL_APP_PASSWORD ? process.env.GMAIL_APP_PASSWORD.trim() : null;
    const smtpPass = process.env.SMTP_PASS ? process.env.SMTP_PASS.trim() : null;

    console.log("[CAREERS] Valid application received.");

    let emailSent = false;
    let messageId = "";

    // OPTION A: Resend API (Primary)
    if (resendApiKey) {
      console.log("[CAREERS] Attempting Resend.");
      try {
        const resendResponse = await fetch("https://api.resend.com/emails", {
          method: "POST",
          signal: AbortSignal.timeout(15000),
          redirect: "error",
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

        if (resendResponse.ok) {
          let resendData:unknown;
          try {resendData=await readResponseJson(resendResponse);}catch {return NextResponse.json({error:"Could not confirm application submission. Please contact us to check."},{status:502});}
          if(!resendData||typeof resendData!=="object"||!("id" in resendData)||typeof resendData.id!=="string"||!resendData.id||resendData.id.length>200){
            // An ambiguous provider response may still mean acceptance. Do not
            // automatically send a second copy or claim confirmed submission.
            return NextResponse.json({error:"Could not confirm application submission. Please contact us to check."},{status:502});
          }
          emailSent = true;
          messageId = resendData.id;
          console.log(`[CAREERS] Email provider accepted request via Resend. Message ID: ${messageId}`);
        } else {
          const errorText = new TextDecoder().decode(await readLimited(resendResponse,65536));
          console.error(`[CAREERS] Resend request failed: HTTP ${resendResponse.status}`);
          if (resendResponse.status === 403 && errorText.includes("validation_error")) {
            console.error(`[CAREERS] Email provider rejected request: Resend unverified domain restriction. Note: Resend onboarding@resend.dev can only deliver to the account owner email address until a domain is verified at resend.com/domains.`);
          }
          // If SMTP fallback is not available, return response immediately
          if (!gmailAppPassword && !smtpPass) {
            return NextResponse.json(
              { error: "Unable to submit your application right now. Please try again or reach us via WhatsApp or email." },
              { status: 502 }
            );
          }
        }
      } catch (resendErr) {
        void resendErr; console.error("[CAREERS] Resend request failed.");
        if (!gmailAppPassword && !smtpPass) {
          return NextResponse.json(
            { error: "Unable to submit your application right now. Please try again." },
            { status: 502 }
          );
        }
      }
    }

    // OPTION B: Direct SMTP / Gmail (Fallback if Resend failed or if Gmail App Password configured)
    if (!emailSent && (gmailAppPassword || smtpPass)) {
      console.log("[CAREERS] Attempting SMTP.");
      try {
        const smtpHost = process.env.SMTP_HOST || "smtp.gmail.com";
        const smtpPort = Number(process.env.SMTP_PORT || 465);
        const smtpUser = process.env.SMTP_USER || recipientEmail;
        const smtpPassword = gmailAppPassword || smtpPass || "";

        const transporter = nodemailer.createTransport({
          host: smtpHost,
          port: smtpPort,
          secure: smtpPort === 465,
          requireTLS: true,
          connectionTimeout: 10_000,
          greetingTimeout: 10_000,
          socketTimeout: 15_000,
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
        console.log(`[CAREERS] SMTP provider accepted the message. Message ID: ${messageId}`);
      } catch (smtpErr) {
        void smtpErr; console.error("[CAREERS] SMTP transmission failed.");
      }
    }

    // Provider Validation & Failure Handling
    if (!emailSent) {
      if (!resendApiKey && !gmailAppPassword && !smtpPass) {
        console.error("[CAREERS] Missing environment configuration: No email credentials configured (neither RESEND_API_KEY nor GMAIL_APP_PASSWORD found in .env.local).");
        return NextResponse.json(
          { error: "Unable to submit your application right now. Please try again or contact us through WhatsApp or email." },
          { status: 503 }
        );
      }
      console.error("[CAREERS] Email transmission failed across all configured providers.");
      return NextResponse.json(
        { error: "Unable to submit your application right now. Please try again or reach us via WhatsApp or email." },
        { status: 502 }
      );
    }

    // 8. Success response: only after the configured mail provider accepts the message. Final inbox delivery is not verified.
    return NextResponse.json({
      success: true,
      message: "Your application has been received successfully.",
    });
  } catch (err: unknown) {
    if(err instanceof InputError)return NextResponse.json({error:err.message},{status:err.status});
    console.error("[CAREERS] Unexpected server error.");
    return NextResponse.json(
      { error: "Unable to submit your application right now. Please try again." },
      { status: 500 }
    );
  }
}
