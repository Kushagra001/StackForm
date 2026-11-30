import { NextRequest, NextResponse } from "next/server";
import { Resend } from "resend";

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const RATE_LIMIT_WINDOW_MS = 10 * 60 * 1000;
const RATE_LIMIT_MAX = 5;
const rateLimitMap = new Map<string, { count: number; resetAt: number }>();

function escapeHtml(value: string): string {
  return value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

function getClientIp(request: NextRequest): string {
  const forwarded = request.headers.get("x-forwarded-for");
  if (forwarded) return forwarded.split(",")[0]?.trim() || "unknown";
  return request.headers.get("x-real-ip") || "unknown";
}

function isRateLimited(ip: string): boolean {
  const now = Date.now();
  if (rateLimitMap.size > 500) {
    for (const [key, val] of rateLimitMap.entries()) {
      if (now > val.resetAt) rateLimitMap.delete(key);
    }
  }
  const entry = rateLimitMap.get(ip);
  if (!entry || now > entry.resetAt) {
    rateLimitMap.set(ip, { count: 1, resetAt: now + RATE_LIMIT_WINDOW_MS });
    return false;
  }
  if (entry.count >= RATE_LIMIT_MAX) return true;
  entry.count += 1;
  return false;
}

export async function POST(request: NextRequest) {
  try {
    if (isRateLimited(getClientIp(request))) {
      return NextResponse.json(
        { error: "Too many requests. Please try again later." },
        { status: 429 }
      );
    }

    const body = await request.json();
    const name = typeof body?.name === "string" ? body.name.trim() : "";
    const email = typeof body?.email === "string" ? body.email.trim() : "";
    const project = typeof body?.project === "string" ? body.project.trim() : "";
    const scope =
      typeof body?.scope === "string" && body.scope.trim().length > 0
        ? body.scope.trim().slice(0, 80)
        : "General Inquiry";

    if (!name || !email || !project) {
      return NextResponse.json(
        { error: "Missing required fields" },
        { status: 400 }
      );
    }

    if (
      name.length > 120 ||
      email.length > 254 ||
      project.length > 3000 ||
      !EMAIL_REGEX.test(email)
    ) {
      return NextResponse.json(
        { error: "Invalid input fields" },
        { status: 400 }
      );
    }

    if (!process.env.RESEND_API_KEY) {
      console.log("Contact form submission:", { name, email, scope, project });
      return NextResponse.json({ ok: true });
    }

    const safeName = escapeHtml(name);
    const safeEmail = escapeHtml(email);
    const safeScope = escapeHtml(scope);
    const safeProject = escapeHtml(project).replace(/\n/g, "<br />");
    const mailtoHref = `mailto:${encodeURIComponent(email)}`;
    const resend = new Resend(process.env.RESEND_API_KEY);

    await Promise.all([
      // 1. Notification to Admin
      resend.emails.send({
        from: "StackForm <contact@stack-form.dev>",
        to: ["hello@stack-form.dev"],
        subject: `New ${scope.replace(/[\r\n]+/g, " ")} inquiry from ${name.replace(/[\r\n]+/g, " ")}`,
        html: `
          <div style="font-family: monospace; background: #080810; color: #f0f0ff; padding: 32px; border-radius: 12px;">
            <h2 style="color: #4f6ef7; margin: 0 0 24px;">New project inquiry</h2>
            <table style="border-collapse: collapse; width: 100%;">
              <tr>
                <td style="color: #8888aa; padding: 8px 0; width: 80px;">Scope</td>
                <td style="color: #4f6ef7; padding: 8px 0;">${safeScope}</td>
              </tr>
              <tr>
                <td style="color: #8888aa; padding: 8px 0; width: 80px;">Name</td>
                <td style="color: #f0f0ff; padding: 8px 0;">${safeName}</td>
              </tr>
              <tr>
                <td style="color: #8888aa; padding: 8px 0;">Email</td>
                <td style="color: #f0f0ff; padding: 8px 0;"><a href="${mailtoHref}" style="color: #4f6ef7;">${safeEmail}</a></td>
              </tr>
              <tr>
                <td style="color: #8888aa; padding: 8px 0; vertical-align: top;">Project</td>
                <td style="color: #f0f0ff; padding: 8px 0;">${safeProject}</td>
              </tr>
            </table>
            <p style="color: #444466; font-size: 11px; margin-top: 32px;">Sent from stack-form.dev contact form</p>
          </div>
        `,
      }),
      // 2. Automated Confirmation Receipt to the Lead
      resend.emails.send({
        from: "Kushagra from StackForm <hello@stack-form.dev>",
        to: [email],
        subject: "Thanks for reaching out! - StackForm",
        html: `
          <div style="font-family: monospace; background: #080810; color: #f0f0ff; padding: 32px; border-radius: 12px; max-width: 600px; margin: 0 auto; border: 1px solid #1a1a2e;">
            <h2 style="color: #4f6ef7; margin: 0 0 16px;">Hello ${safeName},</h2>
            <p style="font-size: 14px; line-height: 1.6; color: #d0d0ee; margin: 0 0 16px;">
              Thanks for reaching out! I've successfully received your project inquiry and am excited to learn more about what you're building.
            </p>
            <p style="font-size: 14px; line-height: 1.6; color: #d0d0ee; margin: 0 0 16px;">
              I personally review every inquiry and will get back to you with my thoughts within 24 hours.
            </p>
            
            <div style="background: #0d0d18; padding: 20px; border-radius: 8px; margin: 24px 0; border: 1px solid #1f1f3a;">
              <h4 style="color: #8888aa; margin: 0 0 12px; text-transform: uppercase; font-size: 11px; letter-spacing: 1px;">Inquiry Details</h4>
              <p style="margin: 0; font-size: 13px; color: #a0a0cc; line-height: 1.5; font-style: italic;">
                "${safeProject}"
              </p>
            </div>

            <p style="font-size: 13px; line-height: 1.6; color: #8888aa; margin: 0 0 16px;">
              If you'd like to share any additional context or schedule a quick call, you can also reach out to me directly on 
              <a href="https://wa.me/918949370535" style="color: #4f6ef7; text-decoration: none; font-weight: bold;">WhatsApp</a> or 
              <a href="https://www.linkedin.com/in/kushagra-singh-negi" style="color: #4f6ef7; text-decoration: none; font-weight: bold;">LinkedIn</a>.
            </p>
            
            <hr style="border: 0; border-top: 1px solid #1a1a2e; margin: 32px 0;" />
            
            <p style="margin: 0; font-size: 14px; color: #f0f0ff; font-weight: bold;">Kushagra Singh Negi</p>
            <p style="margin: 4px 0 0 0; font-size: 12px; color: #8888aa;">Founder &amp; Developer, StackForm</p>
            <p style="margin: 4px 0 0 0; font-size: 11px; color: #4f6ef7;"><a href="https://stack-form.dev" style="color: #4f6ef7; text-decoration: none;">stack-form.dev</a></p>
          </div>
        `,
      }),
    ]);

    return NextResponse.json({ ok: true });
  } catch (error) {
    console.error("Contact form error:", error);
    return NextResponse.json(
      { error: "Failed to send email" },
      { status: 500 }
    );
  }
}
