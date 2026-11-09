using MailKit.Net.Smtp;
using MailKit.Security;
using MimeKit;
using MomentsFreeze.Api.Models.Entities;

namespace MomentsFreeze.Api.Services;

public class MailKitEmailService : IEmailService
{
    private readonly IConfiguration _config;
    private readonly ILogger<MailKitEmailService> _logger;

    public MailKitEmailService(IConfiguration config, ILogger<MailKitEmailService> logger)
    {
        _config = config;
        _logger = logger;
    }

    public async Task SendConsultationConfirmationAsync(ConsultationLead lead)
    {
        var subject = "Thank You for Contacting Moments Freeze — Growth Consultation Received";
        var body = $@"
<!DOCTYPE html>
<html>
<head>
  <meta charset='utf-8'>
  <style>
    body {{ font-family: 'Inter', -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif; background-color: #FAF9F6; margin: 0; padding: 24px; color: #171717; }}
    .container {{ max-width: 600px; margin: 0 auto; background: #FFFFFF; border: 1px solid #D6D0C5; border-radius: 8px; overflow: hidden; }}
    .header {{ background-color: #171717; padding: 32px 24px; text-align: center; border-bottom: 2px solid #C5A15A; }}
    .logo {{ color: #FAF9F6; font-size: 22px; letter-spacing: 0.15em; font-weight: 700; text-transform: uppercase; margin: 0; }}
    .tagline {{ color: #C5A15A; font-size: 13px; letter-spacing: 0.08em; text-transform: uppercase; margin-top: 6px; }}
    .content {{ padding: 32px 24px; }}
    .title {{ font-size: 20px; font-weight: 600; color: #171717; margin-top: 0; }}
    .paragraph {{ font-size: 15px; line-height: 1.6; color: #444444; margin-bottom: 16px; }}
    .summary-card {{ background-color: #FAF9F6; border: 1px solid #EAE5DC; border-left: 3px solid #C5A15A; border-radius: 6px; padding: 18px 20px; margin: 24px 0; }}
    .summary-item {{ font-size: 14px; color: #555555; margin-bottom: 8px; }}
    .summary-item strong {{ color: #171717; }}
    .footer {{ background-color: #FAF9F6; border-top: 1px solid #EAE5DC; padding: 20px 24px; text-align: center; font-size: 12px; color: #888888; }}
  </style>
</head>
<body>
  <div class='container'>
    <div class='header'>
      <h1 class='logo'>Moments Freeze</h1>
      <p class='tagline'>Freeze Your Golden Moments</p>
    </div>
    <div class='content'>
      <h2 class='title'>Dear {System.Net.WebUtility.HtmlEncode(lead.Name)},</h2>
      <p class='paragraph'>
        Thank you for reaching out to <strong>Moments Freeze</strong>. We have successfully received your inquiry for a growth consultation.
      </p>
      <p class='paragraph'>
        Our strategy and visual production team is currently reviewing your brief. A senior director will contact you within <strong>24 business hours</strong> to discuss your goals and coordinate next steps.
      </p>
      <div class='summary-card'>
        <div class='summary-item'><strong>Service Requested:</strong> {System.Net.WebUtility.HtmlEncode(lead.ServiceInterested)}</div>
        <div class='summary-item'><strong>Direct Phone:</strong> {System.Net.WebUtility.HtmlEncode(lead.Phone)}</div>
        <div class='summary-item'><strong>Submission Date:</strong> {lead.CreatedAt:MMMM dd, yyyy HH:mm} UTC</div>
        <div class='summary-item'><strong>Inquiry Summary:</strong> ""{System.Net.WebUtility.HtmlEncode(lead.Message)}""</div>
      </div>
      <p class='paragraph'>
        If your request is time-sensitive, feel free to reply directly to this email or connect with us on WhatsApp.
      </p>
    </div>
    <div class='footer'>
      &copy; {DateTime.UtcNow.Year} Moments Freeze Creative Agency. All rights reserved.<br>
      High-Impact Digital Marketing, 4K Short Films & Commercial Photoshoots.
    </div>
  </div>
</body>
</html>";

        // Dynamically delivers to whatever email the client typed in the form
        _logger.LogInformation("Sending consultation confirmation to client at dynamic email: {ClientEmail} ({Name})", lead.Email, lead.Name);
        await SendEmailSafeAsync(lead.Email, lead.Name, subject, body);
    }

    public async Task SendAdminConsultationAlertAsync(ConsultationLead lead)
    {
        var adminEmail = _config["EmailSettings:AdminRecipientEmail"] ?? "smanojkumarselvam@gmail.com";
        var subject = $"🚨 [New Lead] {lead.Name} — {lead.ServiceInterested}";
        var adminPortalUrl = _config["AdminPortalUrl"] ?? "http://localhost:4200/admin/dashboard";

        var body = $@"
<!DOCTYPE html>
<html>
<head>
  <meta charset='utf-8'>
  <style>
    body {{ font-family: 'Inter', -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif; background-color: #FAF9F6; margin: 0; padding: 24px; color: #171717; }}
    .container {{ max-width: 600px; margin: 0 auto; background: #FFFFFF; border: 1px solid #D6D0C5; border-radius: 8px; overflow: hidden; }}
    .badge {{ display: inline-block; padding: 4px 10px; background-color: #C5A15A; color: #171717; font-weight: 700; font-size: 11px; text-transform: uppercase; letter-spacing: 0.08em; border-radius: 4px; margin-bottom: 10px; }}
    .header {{ background-color: #171717; padding: 24px; color: #FAF9F6; border-bottom: 2px solid #C5A15A; }}
    .content {{ padding: 28px 24px; }}
    .prospect-table {{ width: 100%; border-collapse: collapse; margin: 20px 0; }}
    .prospect-table td {{ padding: 10px 12px; border-bottom: 1px solid #EAE5DC; font-size: 14px; vertical-align: top; }}
    .prospect-table td.label {{ font-weight: 600; width: 35%; color: #555555; background-color: #FAF9F6; }}
    .btn {{ display: inline-block; background-color: #171717; color: #C5A15A; text-decoration: none; padding: 12px 24px; font-weight: 600; border-radius: 4px; margin-top: 18px; }}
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
          <td><strong>{System.Net.WebUtility.HtmlEncode(lead.Name)}</strong></td>
        </tr>
        <tr>
          <td class='label'>Email Address</td>
          <td><a href='mailto:{System.Net.WebUtility.HtmlEncode(lead.Email)}'>{System.Net.WebUtility.HtmlEncode(lead.Email)}</a></td>
        </tr>
        <tr>
          <td class='label'>Phone Number</td>
          <td><a href='tel:{System.Net.WebUtility.HtmlEncode(lead.Phone)}'>{System.Net.WebUtility.HtmlEncode(lead.Phone)}</a></td>
        </tr>
        <tr>
          <td class='label'>Service Interested</td>
          <td><strong>{System.Net.WebUtility.HtmlEncode(lead.ServiceInterested)}</strong></td>
        </tr>
        <tr>
          <td class='label'>Submission Time</td>
          <td>{lead.CreatedAt:yyyy-MM-dd HH:mm:ss} UTC</td>
        </tr>
        <tr>
          <td class='label'>Client Brief</td>
          <td><div style='white-space: pre-wrap; line-height: 1.5;'>{System.Net.WebUtility.HtmlEncode(lead.Message)}</div></td>
        </tr>
      </table>

      <div style='text-align: center; margin-top: 24px;'>
        <a href='{adminPortalUrl}' class='btn' target='_blank'>Open Admin Portal & View Details &rarr;</a>
      </div>
    </div>
  </div>
</body>
</html>";

        _logger.LogInformation("Sending admin alert to configured admin: {AdminEmail}", adminEmail);
        await SendEmailSafeAsync(adminEmail, "Moments Freeze Admin", subject, body);
    }

    public async Task SendFeedbackConfirmationAsync(FeedbackReview review)
    {
        var subject = "Thank You for Your Feedback — Moments Freeze";
        _logger.LogInformation("Feedback received: '{Subject}' from {ClientName} ({Company}) - Rating: {Rating}/5", subject, review.ClientName, review.Company, review.Rating);
        await Task.CompletedTask;
    }

    public async Task SendAdminFeedbackAlertAsync(FeedbackReview review)
    {
        var adminEmail = _config["EmailSettings:AdminRecipientEmail"] ?? "smanojkumarselvam@gmail.com";
        var subject = $"⭐ [New Feedback] {review.ClientName} ({review.Company}) — {review.Rating} Stars";

        var body = $@"
<!DOCTYPE html>
<html>
<body style='font-family: Arial, sans-serif; background-color: #FAF9F6; padding: 24px;'>
  <div style='max-width: 580px; margin: 0 auto; background: #FFFFFF; border: 1px solid #D6D0C5; padding: 24px; border-radius: 8px;'>
    <h3 style='color: #171717; margin-top: 0;'>New Client Testimonial Received</h3>
    <p><strong>Client:</strong> {System.Net.WebUtility.HtmlEncode(review.ClientName)} ({System.Net.WebUtility.HtmlEncode(review.Role)})</p>
    <p><strong>Company:</strong> {System.Net.WebUtility.HtmlEncode(review.Company)}</p>
    <p><strong>Category:</strong> {System.Net.WebUtility.HtmlEncode(review.ServiceCategory)}</p>
    <p><strong>Rating:</strong> {review.Rating} / 5 Stars</p>
    <p><strong>Quote:</strong> ""{System.Net.WebUtility.HtmlEncode(review.Quote)}""</p>
    <p><strong>Recommendation:</strong> {(review.Recommendation ? "Yes" : "No")}</p>
  </div>
</body>
</html>";

        await SendEmailSafeAsync(adminEmail, "Moments Freeze Admin", subject, body);
    }

    private async Task SendEmailSafeAsync(string recipientEmail, string recipientName, string subject, string htmlBody)
    {
        var emailSettings = _config.GetSection("EmailSettings");
        var rawPassword = emailSettings["SmtpPassword"] ?? "";
        // Clean out spaces from Gmail App Password (e.g. 'jikq hdos mbjm ment' -> 'jikqhdosmbjmment')
        var smtpPassword = rawPassword.Replace(" ", "").Trim();

        var enableLiveEmail = emailSettings.GetValue<bool>("EnableLiveEmail", false) || !string.IsNullOrWhiteSpace(smtpPassword);
        var smtpHost = emailSettings["SmtpHost"] ?? "smtp.gmail.com";
        var smtpPort = emailSettings.GetValue<int>("SmtpPort", 587);

        // Ensure valid From address for Gmail SMTP
        var senderEmail = emailSettings["SenderEmail"] ?? "smanojkumarselvam@gmail.com";
        if (senderEmail.Contains("smanojumarselvam"))
        {
            senderEmail = "smanojkumarselvam@gmail.com";
        }
        var senderName = emailSettings["SenderDisplayName"] ?? "Moments Freeze";
        var smtpUsername = emailSettings["SmtpUsername"] ?? senderEmail;

        _logger.LogInformation("Preparing email to: {Email} | Subject: {Subject} | Live: {EnableLive}", recipientEmail, subject, enableLiveEmail);

        if (!enableLiveEmail || string.IsNullOrWhiteSpace(smtpPassword))
        {
            _logger.LogInformation("[SIMULATED EMAIL DISPATCH]\nTo: {ToName} <{ToEmail}>\nSubject: {Subject}\nHost: {Host}:{Port}\nNote: To send live emails, set EmailSettings:EnableLiveEmail=true and supply your SmtpPassword in appsettings.json or via environment variables.", recipientName, recipientEmail, subject, smtpHost, smtpPort);
            return;
        }

        try
        {
            var message = new MimeMessage();
            message.From.Add(new MailboxAddress(senderName, senderEmail));
            message.To.Add(new MailboxAddress(recipientName, recipientEmail));
            message.Subject = subject;

            var bodyBuilder = new BodyBuilder
            {
                HtmlBody = htmlBody
            };
            message.Body = bodyBuilder.ToMessageBody();

            using var client = new SmtpClient();
            client.ServerCertificateValidationCallback = (s, c, h, e) => true;

            await client.ConnectAsync(smtpHost, smtpPort, SecureSocketOptions.StartTls);
            if (!string.IsNullOrWhiteSpace(smtpUsername) && !string.IsNullOrWhiteSpace(smtpPassword))
            {
                await client.AuthenticateAsync(smtpUsername, smtpPassword);
            }

            await client.SendAsync(message);
            await client.DisconnectAsync(true);

            _logger.LogInformation("✅ LIVE Email successfully dispatched to {RecipientEmail} via {SmtpHost}", recipientEmail, smtpHost);
        }
        catch (Exception ex)
        {
            // Log full exception details to diagnose any SMTP credential or network issue
            _logger.LogError(ex, "❌ Failed to dispatch email to {RecipientEmail}: {Message}", recipientEmail, ex.Message);
        }
    }
}
