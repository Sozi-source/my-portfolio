import fs from "fs/promises";
import path from "path";
import { NextRequest, NextResponse } from "next/server";
import { getCloudflareEnvSafe } from "@/lib/cloudflare";

interface ContactPayload {
  name?: unknown;
  email?: unknown;
  subject?: unknown;
  message?: unknown;
  companyWebsite?: unknown; // Honeypot field
}

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export async function POST(req: NextRequest) {
  let body: ContactPayload;
  try {
    body = (await req.json()) as ContactPayload;
  } catch {
    return NextResponse.json({ error: "Invalid JSON payload." }, { status: 400 });
  }

  // Silently accept honeypot traps without delivering
  if (typeof body.companyWebsite === "string" && body.companyWebsite.trim().length > 0) {
    return NextResponse.json({ ok: true, delivery: "accepted" });
  }

  const name = typeof body.name === "string" ? body.name.trim() : "";
  const email = typeof body.email === "string" ? body.email.trim() : "";
  const subject = typeof body.subject === "string" ? body.subject.trim() : "";
  const message = typeof body.message === "string" ? body.message.trim() : "";

  if (name.length < 2 || name.length > 100) {
    return NextResponse.json(
      { error: "Please provide your name (2–100 characters)." },
      { status: 400 }
    );
  }
  if (!EMAIL_RE.test(email) || email.length > 160) {
    return NextResponse.json(
      { error: "Please provide a valid email address." },
      { status: 400 }
    );
  }
  if (subject.length < 3 || subject.length > 160) {
    return NextResponse.json(
      { error: "Please provide a short subject (3–160 characters)." },
      { status: 400 }
    );
  }
  if (message.length < 10 || message.length > 4000) {
    return NextResponse.json(
      { error: "Please write a message between 10 and 4000 characters." },
      { status: 400 }
    );
  }

  const submission = {
    id: crypto.randomUUID(),
    name,
    email,
    subject,
    message,
    receivedAt: new Date().toISOString(),
  };

  const cfEnv = await getCloudflareEnvSafe();
  let sentViaEmail = false;
  const resendKey = process.env.RESEND_API_KEY?.trim() || cfEnv?.RESEND_API_KEY?.trim();
  if (resendKey) {
    const toEmail =
      process.env.CONTACT_TO_EMAIL?.trim() ||
      cfEnv?.CONTACT_TO_EMAIL?.trim() ||
      "osoziw@gmail.com";
    const fromEmail =
      process.env.CONTACT_FROM_EMAIL?.trim() ||
      cfEnv?.CONTACT_FROM_EMAIL?.trim() ||
      "Portfolio <onboarding@resend.dev>";

    try {
      const emailRes = await fetch("https://api.resend.com/emails", {
        method: "POST",
        headers: {
          Authorization: `Bearer ${resendKey}`,
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          from: fromEmail,
          to: [toEmail],
          reply_to: email,
          subject: `[Portfolio Inquiry] ${subject}`,
          text: `From: ${name} <${email}>\nSubject: ${subject}\n\n${message}`,
        }),
      });
      sentViaEmail = emailRes.ok;
    } catch {
      sentViaEmail = false;
    }
  }

  // Persist to Cloudflare R2 inbox when bound on Cloudflare Workers
  try {
    if (cfEnv?.VAULT_BUCKET) {
      await cfEnv.VAULT_BUCKET.put(
        `inbox/${submission.receivedAt.slice(0, 10)}/${submission.id}.json`,
        JSON.stringify(submission, null, 2),
        { httpMetadata: { contentType: "application/json" } }
      );
    }
  } catch {
    // Non-fatal if R2 bucket is not provisioned yet
  }

  // Persist locally when filesystem is writable (dev/self-hosted)
  try {
    const inboxDir = path.resolve(process.cwd(), "private", "inbox");
    await fs.mkdir(inboxDir, { recursive: true });
    await fs.appendFile(
      path.join(inboxDir, "messages.jsonl"),
      JSON.stringify(submission) + "\n",
      "utf8"
    );
  } catch {
    // Serverless read-only filesystems skip disk append gracefully
  }

  return NextResponse.json({
    ok: true,
    id: submission.id,
    delivery: sentViaEmail ? "email" : "saved",
  });
}
