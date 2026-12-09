
import { NextResponse } from "next/server";
import nodemailer from "nodemailer";

export async function POST(req: Request) {
  try {
    const { fullName, email, subject, message } = await req.json();

    // 1. Create transporter
    const transporter = nodemailer.createTransport({
      host: process.env.SMTP_HOST, // e.g. "mail.agrigate.asia"
      port: Number(process.env.SMTP_PORT) || 465,
      secure: true, // true for port 465, false for 587
      auth: {
        user: process.env.SMTP_USER, // full email 
        pass: process.env.SMTP_PASS, // webmail password
      },
    });

    // 2. Send email
    await transporter.sendMail({
      from: `"${fullName}" <${email}>`, // sender info
      to: "info@agrigate.asia", // recipient
      subject: subject,
      text: message,
      html: `<p><strong>Name:</strong> ${fullName}</p>
             <p><strong>Email:</strong> ${email}</p>
             <p><strong>Message:</strong><br/>${message}</p>`,
    });

    return NextResponse.json({ success: true });
  } catch (error) {
    console.error("Email error:", error);
    return NextResponse.json({ success: false, error: error }, { status: 500 });
  }
}
