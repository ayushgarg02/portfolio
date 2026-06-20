import { NextResponse } from "next/server";
import { connectToDatabase } from "../../../lib/mongodb";
import { Message } from "../../../lib/messageModel";
import { Resend } from "resend";

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function validatePayload(payload: Record<string, unknown>) {
  const errors: Record<string, string> = {};
  const name = typeof payload.name === "string" ? payload.name.trim() : "";
  const email = typeof payload.email === "string" ? payload.email.trim() : "";
  const subject = typeof payload.subject === "string" ? payload.subject.trim() : "";
  const message = typeof payload.message === "string" ? payload.message.trim() : "";

  if (!name) {
    errors.name = "Name is required.";
  }

  if (!email) {
    errors.email = "Email is required.";
  } else if (!EMAIL_REGEX.test(email)) {
    errors.email = "Enter a valid email address.";
  }

  if (!subject) {
    errors.subject = "Subject is required.";
  }

  if (!message) {
    errors.message = "Message is required.";
  }

  return { errors, name, email, subject, message };
}

export async function POST(req: Request) {
  try {
    const payload = await req.json();
    const { errors, name, email, subject, message } = validatePayload(payload);

    if (Object.keys(errors).length > 0) {
      return NextResponse.json({ error: "Validation failed.", details: errors }, { status: 400 });
    }

    await connectToDatabase();

    const savedMessage = await Message.create({
      name,
      email,
      subject,
      message,
    });

    const apiKey = process.env.RESEND_API_KEY;
    if (!apiKey) {
      return NextResponse.json({ error: "Email provider is not configured." }, { status: 500 });
    }

    const resend = new Resend(apiKey);
    await resend.emails.send({
      from: "no-reply@portfolio.example.com",
      to: process.env.NOTIFY_EMAIL || "aayushgarg711@gmail.com",
      subject: `New contact request from ${savedMessage.name}`,
      html: `
        <div style="font-family: Arial, sans-serif; color: #111; line-height: 1.6;">
          <h2>New contact request</h2>
          <p><strong>Name:</strong> ${savedMessage.name}</p>
          <p><strong>Email:</strong> ${savedMessage.email}</p>
          <p><strong>Subject:</strong> ${savedMessage.subject}</p>
          <p><strong>Message:</strong></p>
          <p>${savedMessage.message.replace(/\n/g, "<br />")}</p>
          <p style="margin-top: 24px; color: #555;">Saved to MongoDB at ${savedMessage.createdAt.toISOString()}</p>
        </div>
      `,
    });

    return NextResponse.json({ ok: true }, { status: 200 });
  } catch (error) {
    console.error("Contact API error:", error);
    return NextResponse.json({ error: "Unable to process contact request." }, { status: 500 });
  }
}
