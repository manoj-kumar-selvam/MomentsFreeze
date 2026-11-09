const nodemailer = require("nodemailer");

exports.handler = async (event) => {
  // Common CORS and Content headers
  const headers = {
    "Access-Control-Allow-Origin": "*",
    "Access-Control-Allow-Headers": "Content-Type, Authorization",
    "Access-Control-Allow-Methods": "POST, OPTIONS",
    "Content-Type": "application/json"
  };

  // Handle preflight OPTIONS request
  if (event.httpMethod === "OPTIONS") {
    return {
      statusCode: 204,
      headers,
      body: ""
    };
  }

  if (event.httpMethod !== "POST") {
    return {
      statusCode: 405,
      headers,
      body: JSON.stringify({ error: "Method Not Allowed. Use POST." })
    };
  }

  try {
    const data = JSON.parse(event.body || "{}");
    const name = (data.name || "").trim();
    const email = (data.email || "").trim().toLowerCase();
    const phone = (data.phone || "").trim();
    const serviceInterested = (data.serviceInterested || "Digital Marketing").trim();
    const message = (data.message || "").trim();

    if (!name || !email) {
      return {
        statusCode: 400,
        headers,
        body: JSON.stringify({ error: "Name and email are required." })
      };
    }

    // Gmail SMTP credentials
    const smtpUser = process.env.SMTP_USER || "smanojkumarselvam@gmail.com";
    const rawPass = process.env.SMTP_PASS || "jikq hdos mbjm ment";
    const smtpPass = rawPass.replace(/\s+/g, "").trim();
    const adminEmail = process.env.ADMIN_EMAIL || "smanojkumarselvam@gmail.com";

    const transporter = nodemailer.createTransport({
      host: "smtp.gmail.com",
      port: 587,
      secure: false, // TLS via STARTTLS
      auth: {
        user: smtpUser,
        pass: smtpPass
      },
      tls: {
        rejectUnauthorized: false
      }
    });

    const submissionTime = new Date().toUTCString();

    // 1. Personalized luxury confirmation email to prospective client
    const clientHtml = `
<!DOCTYPE html>
<html>
<head>
  <meta charset='utf-8'>
  <style>
    body { font-family: 'Inter', -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif; background-color: #FAF9F6; margin: 0; padding: 24px; color: #171717; }
    .container { max-width: 600px; margin: 0 auto; background: #FFFFFF; border: 1px solid #D6D0C5; border-radius: 8px; overflow: hidden; }
    .header { background-color: #171717; padding: 32px 24px; text-align: center; border-bottom: 2px solid #C5A15A; }
    .logo { color: #FAF9F6; font-size: 22px; letter-spacing: 0.15em; font-weight: 700; text-transform: uppercase; margin: 0; }
    .tagline { color: #C5A15A; font-size: 13px; letter-spacing: 0.08em; text-transform: uppercase; margin-top: 6px; }
    .content { padding: 32px 24px; }
    .title { font-size: 20px; font-weight: 600; color: #171717; margin-top: 0; }
    .paragraph { font-size: 15px; line-height: 1.6; color: #444444; margin-bottom: 16px; }
    .summary-card { background-color: #FAF9F6; border: 1px solid #EAE5DC; border-left: 3px solid #C5A15A; border-radius: 6px; padding: 18px 20px; margin: 24px 0; }
    .summary-item { font-size: 14px; color: #555555; margin-bottom: 8px; }
    .summary-item strong { color: #171717; }
    .footer { background-color: #FAF9F6; border-top: 1px solid #EAE5DC; padding: 20px 24px; text-align: center; font-size: 12px; color: #888888; }
  </style>
</head>
<body>
  <div class='container'>
    <div class='header'>
      <h1 class='logo'>Moments Freeze</h1>
      <p class='tagline'>Freeze Your Golden Moments</p>
    </div>
    <div class='content'>
      <h2 class='title'>Dear ${escapeHtml(name)},</h2>
      <p class='paragraph'>
        Thank you for reaching out to <strong>Moments Freeze</strong>. We have successfully received your inquiry for a growth consultation.
      </p>
      <p class='paragraph'>
        Our strategy and visual production team is currently reviewing your brief. A senior director will contact you within <strong>24 business hours</strong> to discuss your goals and coordinate next steps.
      </p>
      <div class='summary-card'>
        <div class='summary-item'><strong>Service Requested:</strong> ${escapeHtml(serviceInterested)}</div>
        <div class='summary-item'><strong>Direct Phone:</strong> ${escapeHtml(phone)}</div>
        <div class='summary-item'><strong>Submission Time:</strong> ${submissionTime}</div>
        <div class='summary-item'><strong>Inquiry Summary:</strong> "${escapeHtml(message)}"</div>
      </div>
      <p class='paragraph'>
        If your request is time-sensitive, feel free to reply directly to this email or connect with us on WhatsApp.
      </p>
    </div>
    <div class='footer'>
      &copy; ${new Date().getFullYear()} Moments Freeze Creative Agency. All rights reserved.<br>
      High-Impact Digital Marketing, 4K Short Films & Commercial Photoshoots.
    </div>
  </div>
</body>
</html>`;

    // 2. High-priority lead alert to Admin
    const adminHtml = `
<!DOCTYPE html>
<html>
<head>
  <meta charset='utf-8'>
  <style>
    body { font-family: 'Inter', -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif; background-color: #FAF9F6; margin: 0; padding: 24px; color: #171717; }
    .container { max-width: 600px; margin: 0 auto; background: #FFFFFF; border: 1px solid #D6D0C5; border-radius: 8px; overflow: hidden; }
    .badge { display: inline-block; padding: 4px 10px; background-color: #C5A15A; color: #171717; font-weight: 700; font-size: 11px; text-transform: uppercase; letter-spacing: 0.08em; border-radius: 4px; margin-bottom: 10px; }
    .header { background-color: #171717; padding: 24px; color: #FAF9F6; border-bottom: 2px solid #C5A15A; }
    .content { padding: 28px 24px; }
    .prospect-table { width: 100%; border-collapse: collapse; margin: 20px 0; }
    .prospect-table td { padding: 10px 12px; border-bottom: 1px solid #EAE5DC; font-size: 14px; vertical-align: top; }
    .prospect-table td.label { font-weight: 600; width: 35%; color: #555555; background-color: #FAF9F6; }
  </style>
</head>
<body>
  <div class='container'>
    <div class='header'>
      <span class='badge'>New Inbound Lead</span>
      <h2 style='margin: 0; color: #FFFFFF;'>Growth Consultation Inquiry</h2>
    </div>
    <div class='content'>
      <p style='color: #444444; font-size: 15px;'>A prospective client has submitted an inquiry through the Moments Freeze website:</p>
      
      <table class='prospect-table'>
        <tr>
          <td class='label'>Client Name</td>
          <td><strong>${escapeHtml(name)}</strong></td>
        </tr>
        <tr>
          <td class='label'>Email Address</td>
          <td><a href='mailto:${escapeHtml(email)}'>${escapeHtml(email)}</a></td>
        </tr>
        <tr>
          <td class='label'>Phone Number</td>
          <td><a href='tel:${escapeHtml(phone)}'>${escapeHtml(phone)}</a></td>
        </tr>
        <tr>
          <td class='label'>Service Interested</td>
          <td><strong>${escapeHtml(serviceInterested)}</strong></td>
        </tr>
        <tr>
          <td class='label'>Submission Time</td>
          <td>${submissionTime}</td>
        </tr>
        <tr>
          <td class='label'>Client Brief</td>
          <td><div style='white-space: pre-wrap; line-height: 1.5;'>${escapeHtml(message)}</div></td>
        </tr>
      </table>
    </div>
  </div>
</body>
</html>`;

    // Dispatch both emails simultaneously
    await Promise.all([
      transporter.sendMail({
        from: `"Moments Freeze Luxury Marketing" <${smtpUser}>`,
        to: email,
        subject: "Thank You for Contacting Moments Freeze — Growth Consultation Received",
        html: clientHtml
      }),
      transporter.sendMail({
        from: `"Moments Freeze Gateway" <${smtpUser}>`,
        to: adminEmail,
        subject: `🚨 [New Lead] ${name} — ${serviceInterested}`,
        html: adminHtml
      })
    ]);

    return {
      statusCode: 200,
      headers,
      body: JSON.stringify({
        success: true,
        message: "Thank you! Your consultation request has been received. Our team will contact you within 24 hours.",
        id: Date.now().toString()
      })
    };
  } catch (err) {
    console.error("Netlify Function Email Dispatch Error:", err);
    return {
      statusCode: 500,
      headers,
      body: JSON.stringify({
        error: "Failed to dispatch email",
        details: err.message
      })
    };
  }
};

function escapeHtml(str) {
  if (!str) return "";
  return String(str)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#039;");
}
