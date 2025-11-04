import nodemailer from "nodemailer";
import dotenv from "dotenv";
import config from "../config";
dotenv.config();

const transporter = nodemailer.createTransport({
  host: config.SMTP_HOST,
  port: Number(config.SMTP_PORT),
  secure: true,
  auth: {
    user: config.SMTP_USER,
    pass: config.SMTP_PASS,
  },
});

export async function sendEmail(to: string, subject: string, html: string) {
  const info = await transporter.sendMail({
    from: `"${process.env.FROM_NAME}" <${
      config.SMTP_FROM || process.env.SMTP_USER
    }>`,
    to,
    subject,
    html,
  });
  return info;
}

export function formatTaskEmail(task: any, note = "") {
  return `
    <p>${note}</p>
    <h3>Task: ${task.title}</h3>
    <p><strong>Assigned:</strong> ${new Date(
      task.createdAt
    ).toLocaleString()}</p>
    <p><strong>Start:</strong> ${new Date(task.startDate).toLocaleString()}</p>
    <p><strong>End:</strong> ${new Date(task.endDate).toLocaleString()}</p>
    <p><a href="#">Open in app</a></p>
  `;
}
