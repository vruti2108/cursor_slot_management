import nodemailer from 'nodemailer';
import { config } from '../config/env';

const transporter = nodemailer.createTransport({
  host: config.smtp.host,
  port: config.smtp.port,
  secure: config.smtp.port === 465,
  auth: { user: config.smtp.user, pass: config.smtp.pass },
});

interface ApprovalEmailPayload {
  to: string;
  name: string;
  preferredDate: string;
  preferredTime: string;
  adminMessage?: string;
}

export const sendApprovalEmail = async ({ to, name, preferredDate, preferredTime, adminMessage }: ApprovalEmailPayload) => {
  const html = `
    <div style="font-family:Arial,sans-serif;padding:16px;color:#111">
      <h2 style="color:#0f172a;">Your request to connect is approved</h2>
      <p>Hi ${name},</p>
      <p>Your meeting with the CEO is confirmed for <strong>${preferredDate}</strong> at <strong>${preferredTime}</strong>.</p>
      ${
        adminMessage
          ? `<p style="margin-top:12px;padding:12px;background:#f1f5f9;border-radius:8px;">Message from CEO:<br/>${adminMessage}</p>`
          : ''
      }
      <p>If you need to reschedule, reply to this email.</p>
      <p style="margin-top:16px;">Thanks,<br/>CEO Office</p>
    </div>
  `;

  await transporter.sendMail({
    from: config.smtp.fromEmail,
    to,
    subject: 'Your connection request is approved',
    html,
  });
};

interface NewRequestEmailPayload {
  name: string;
  email: string;
  reason: string;
  preferredDate: string;
  preferredTime: string;
}

export const sendNewRequestEmail = async (payload: NewRequestEmailPayload) => {
  const { name, email, reason, preferredDate, preferredTime } = payload;
  const html = `
    <div style="font-family:Arial,sans-serif;padding:16px;color:#111">
      <h2 style="color:#0f172a;">New connect request</h2>
      <p><strong>Name:</strong> ${name}</p>
      <p><strong>Email:</strong> ${email}</p>
      <p><strong>Reason:</strong> ${reason}</p>
      <p><strong>Preferred date:</strong> ${preferredDate}</p>
      <p><strong>Preferred time:</strong> ${preferredTime}</p>
      <p>Review and respond in the admin dashboard.</p>
    </div>
  `;

  await transporter.sendMail({
    from: config.smtp.fromEmail,
    to: config.smtp.fromEmail,
    subject: 'New connection request',
    html,
  });
};

