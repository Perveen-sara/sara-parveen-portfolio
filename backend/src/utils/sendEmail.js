const nodemailer = require("nodemailer");

async function sendContactNotification(contact) {
  const { SMTP_HOST, SMTP_PORT, SMTP_SECURE, SMTP_USER, SMTP_PASS, MAIL_FROM, CONTACT_TO } = process.env;

  if (!SMTP_HOST || !SMTP_USER || !SMTP_PASS || !CONTACT_TO) {
    console.warn("SMTP is not fully configured; contact message was saved without email notification.");
    return false;
  }

  const transporter = nodemailer.createTransport({
    host: SMTP_HOST,
    port: Number(SMTP_PORT || 465),
    secure: String(SMTP_SECURE || "true") === "true",
    auth: { user: SMTP_USER, pass: SMTP_PASS }
  });

  await transporter.sendMail({
    from: MAIL_FROM || SMTP_USER,
    to: CONTACT_TO,
    replyTo: contact.email,
    subject: `New portfolio message: ${contact.subject || "General inquiry"}`,
    text: [
      `Name: ${contact.name}`,
      `Email: ${contact.email}`,
      `Subject: ${contact.subject || "Portfolio inquiry"}`,
      "",
      "Message:",
      contact.message
    ].join("\n"),
    html: `
      <div style="font-family:Arial,sans-serif;line-height:1.6;color:#182033">
        <h2>New portfolio message</h2>
        <p><b>Name:</b> ${escapeHtml(contact.name)}</p>
        <p><b>Email:</b> ${escapeHtml(contact.email)}</p>
        <p><b>Subject:</b> ${escapeHtml(contact.subject || "Portfolio inquiry")}</p>
        <hr />
        <p style="white-space:pre-wrap">${escapeHtml(contact.message)}</p>
      </div>
    `
  });

  return true;
}

function escapeHtml(value) {
  return String(value).replace(/[&<>"']/g, (char) => ({
    "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;"
  }[char]));
}

module.exports = sendContactNotification;
