import { NextResponse } from "next/server";

// In-memory rate limiting: Max 15 submissions per IP per 10 minutes (best-effort)
const rateLimitMap = new Map<string, { count: number; resetTime: number }>();
const RATE_LIMIT_WINDOW_MS = 10 * 60 * 1000;
const MAX_REQUESTS_PER_WINDOW = process.env.NODE_ENV === "development" ? 60 : 15;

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

export async function POST(request: Request) {
  try {
    // 1. IP Rate Limiting
    const forwardedFor = request.headers.get("x-forwarded-for");
    const clientIp = forwardedFor ? forwardedFor.split(",")[0].trim() : "127.0.0.1";

    if (!checkRateLimit(clientIp)) {
      return NextResponse.json(
        {
          success: false,
          error: "Too many requests. Please wait a few minutes before trying again.",
        },
        { status: 429 }
      );
    }

    // 2. Parse & Validate JSON payload
    const body = await request.json().catch(() => null);
    if (!body || typeof body !== "object") {
      return NextResponse.json(
        { success: false, error: "Invalid request payload." },
        { status: 400 }
      );
    }

    const {
      name,
      email,
      phone,
      organization,
      designation,
      programType,
      message,
      source,
      gatedPdfUrl,
      website_url, // Honeypot field
    } = body;

    // 3. Honeypot anti-spam check
    if (website_url && typeof website_url === "string" && website_url.trim().length > 0) {
      console.warn(`[CONTACT SPAM] Honeypot triggered from IP: ${clientIp}`);
      // Return 200 to drop bot without giving clues
      return NextResponse.json({
        success: true,
        message: "Lead captured successfully",
        downloadUrl: gatedPdfUrl || undefined,
      });
    }

    const trimmedName = typeof name === "string" ? name.trim() : "";
    const trimmedEmail = typeof email === "string" ? email.trim().toLowerCase() : "";
    const trimmedPhone = typeof phone === "string" ? phone.trim() : "";
    const trimmedOrg = typeof organization === "string" ? organization.trim() : "";
    const trimmedDesignation = typeof designation === "string" ? designation.trim() : "";
    const trimmedProgram = typeof programType === "string" ? programType.trim() : "General";
    const trimmedMessage = typeof message === "string" ? message.trim() : "";

    // 4. Input constraints
    if (!trimmedName || trimmedName.length < 2) {
      return NextResponse.json(
        { success: false, error: "Please enter your name." },
        { status: 400 }
      );
    }

    if (!trimmedEmail && !trimmedPhone) {
      return NextResponse.json(
        {
          success: false,
          error: "Please provide at least an email address or phone number.",
        },
        { status: 400 }
      );
    }

    if (trimmedEmail) {
      const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      if (!emailRegex.test(trimmedEmail)) {
        return NextResponse.json(
          { success: false, error: "Please provide a valid email address." },
          { status: 400 }
        );
      }
    }

    if (trimmedPhone) {
      const cleanedPhone = trimmedPhone.replace(/[^0-9]/g, "");
      if (cleanedPhone.length < 7 || cleanedPhone.length > 15) {
        return NextResponse.json(
          { success: false, error: "Please provide a valid phone or WhatsApp number." },
          { status: 400 }
        );
      }
    }

    if (trimmedMessage.length > 3000) {
      return NextResponse.json(
        { success: false, error: "Message exceeds maximum allowed length." },
        { status: 400 }
      );
    }

    const contactEmail = process.env.CONTACT_EMAIL || "contactrupeevalcore@gmail.com";
    const backupEmail = process.env.BACKUP_CONTACT_EMAIL || process.env.BCC_EMAIL;
    const resendApiKey = process.env.RESEND_API_KEY;

    if (!resendApiKey) {
      console.error("[CONTACT ERROR] RESEND_API_KEY is not configured.");
      return NextResponse.json(
        {
          success: false,
          error: "We couldn't process your request right now. Please reach us directly via WhatsApp or phone.",
        },
        { status: 500 }
      );
    }

    const emailSubject = `[RupeeValcore Lead] New Lead: ${trimmedName} (${trimmedProgram || "General Enquiry"})`;
    const emailHtml = `
      <div style="font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif; padding: 24px; color: #1e293b; line-height: 1.6; background-color: #f8fafc; border-radius: 8px;">
        <h2 style="color: #071A35; border-bottom: 2px solid #C4922A; padding-bottom: 12px; margin-top: 0;">New RupeeValcore Website Lead</h2>
        <table style="width: 100%; border-collapse: collapse; margin-top: 16px;">
          <tr><td style="padding: 8px 0; font-weight: bold; width: 140px; color: #475569;">Name:</td><td style="padding: 8px 0;">${trimmedName}</td></tr>
          <tr><td style="padding: 8px 0; font-weight: bold; color: #475569;">Designation / Role:</td><td style="padding: 8px 0;">${trimmedDesignation || "Not provided"}</td></tr>
          <tr><td style="padding: 8px 0; font-weight: bold; color: #475569;">Institution / Org:</td><td style="padding: 8px 0;">${trimmedOrg || "N/A"}</td></tr>
          <tr><td style="padding: 8px 0; font-weight: bold; color: #475569;">Email:</td><td style="padding: 8px 0;">${trimmedEmail || "Not provided"}</td></tr>
          <tr><td style="padding: 8px 0; font-weight: bold; color: #475569;">Phone:</td><td style="padding: 8px 0;">${trimmedPhone || "Not provided"}</td></tr>
          <tr><td style="padding: 8px 0; font-weight: bold; color: #475569;">Program / Segment:</td><td style="padding: 8px 0;">${trimmedProgram}</td></tr>
          <tr><td style="padding: 8px 0; font-weight: bold; color: #475569;">Lead Context:</td><td style="padding: 8px 0;">${source || "Website Modal Form"}</td></tr>
          ${gatedPdfUrl ? `<tr><td style="padding: 8px 0; font-weight: bold; color: #475569;">Requested PDF:</td><td style="padding: 8px 0;"><a href="${gatedPdfUrl}">${gatedPdfUrl}</a></td></tr>` : ""}
        </table>
        ${
          trimmedMessage
            ? `<div style="margin-top: 20px;">
                <p style="font-weight: bold; color: #475569; margin-bottom: 6px;">Message / Notes:</p>
                <div style="background: #ffffff; padding: 14px; border-left: 4px solid #C4922A; border-radius: 4px; box-shadow: 0 1px 3px rgba(0,0,0,0.05);">
                  ${trimmedMessage.replace(/\n/g, "<br/>")}
                </div>
              </div>`
            : ""
        }
        <hr style="margin-top: 24px; border: 0; border-top: 1px solid #e2e8f0;" />
        <p style="font-size: 12px; color: #94a3b8; margin-bottom: 0;">Sent securely from rupeevalcore.in lead capture system.</p>
      </div>
    `;

    const bccList = backupEmail ? [backupEmail] : undefined;

    const resendRes = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${resendApiKey}`,
      },
      body: JSON.stringify({
        from: "RupeeValcore Leads <onboarding@resend.dev>",
        to: [contactEmail],
        ...(bccList ? { bcc: bccList } : {}),
        subject: emailSubject,
        html: emailHtml,
        reply_to: trimmedEmail || undefined,
      }),
    });

    if (!resendRes.ok) {
      const errorText = await resendRes.text();
      console.error("[CONTACT RESEND FAILURE]", resendRes.status, errorText);
      return NextResponse.json(
        {
          success: false,
          error: "We couldn't send your request right now. Please try again or contact us directly via WhatsApp/Phone.",
        },
        { status: 502 }
      );
    }

    const data = await resendRes.json();

    return NextResponse.json({
      success: true,
      message: "Lead captured successfully",
      messageId: data?.id,
      downloadUrl: gatedPdfUrl || undefined,
    });
  } catch (err: unknown) {
    console.error("[CONTACT UNHANDLED ERROR]", err);
    return NextResponse.json(
      {
        success: false,
        error: "An unexpected error occurred while processing your request. Please try again.",
      },
      { status: 500 }
    );
  }
}
