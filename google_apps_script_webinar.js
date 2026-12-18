/**
 * KQE Events — Google Apps Script for 1-Day Agentic AI Webinar
 * (Free Registration + Google Sheet Logging + Responsive Colorful Email Automation)
 *
 * GOOGLE SHEET COLUMNS (Tab name: "Registrations"):
 * 1. Timestamp
 * 2. Ticket ID
 * 3. Event Title
 * 4. Event ID
 * 5. Full Name
 * 6. Email
 * 7. Phone
 * 8. Year
 * 9. College
 * 10. Department
 * 11. Status
 *
 * SETUP INSTRUCTIONS:
 * 1. Open Google Sheets (https://sheets.new) and rename the first tab to "Registrations".
 * 2. (Optional) Paste the 11 column headers above in Row 1, or let the script auto-create them.
 * 3. Go to Extensions -> Apps Script, replace all code with this file, and Save.
 * 4. Click Deploy -> New deployment -> Web app -> Execute as: Me -> Who has access: Anyone.
 * 5. Copy the Web App URL and update EVENT_WEBHOOKS['AGENTIC_AI_WEBINAR'] in src/services/registration.ts.
 */

var WHATSAPP_GROUP_URL = "https://chat.whatsapp.com/IC2RHavyb6l4bSYCaXda42?s=cl&p=a&iam=2";
var BRAND_LOGO_URL = "https://res.cloudinary.com/dwv8kc9vb/image/upload/v1788465282/KAIZEN_Q_EVENTS_kxjtz4.png";

function escapeHtml(value) {
  return String(value == null ? "" : value)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

function sanitizeSheetCell(value) {
  var str = String(value == null ? "" : value);
  if (/^[=+\-@\t\r]/.test(str)) {
    return "'" + str;
  }
  return str;
}

function doPost(e) {
  try {
    var data = JSON.parse(e.postData.contents);
    return handleWebinarRegistration(data);
  } catch (error) {
    return ContentService
      .createTextOutput(JSON.stringify({ "result": "error", "error": error.toString() }))
      .setMimeType(ContentService.MimeType.JSON);
  }
}

function doGet() {
  return ContentService.createTextOutput("KQE Agentic AI Webinar Registration Endpoint Active!");
}

function handleWebinarRegistration(data) {
  var ss = SpreadsheetApp.getActiveSpreadsheet();
  var sheet = ss.getSheetByName("Registrations") || ss.getActiveSheet();

  if (sheet.getLastRow() === 0) {
    sheet.appendRow([
      "Timestamp",
      "Ticket ID",
      "Event Title",
      "Event ID",
      "Full Name",
      "Email",
      "Phone",
      "Year",
      "College",
      "Department",
      "Status"
    ]);
  }

  var emailLower = (data.email || "").toString().trim().toLowerCase();
  if (emailLower && sheet.getLastRow() > 1) {
    var existingRows = sheet.getRange(2, 2, sheet.getLastRow() - 1, 5).getValues();
    for (var i = 0; i < existingRows.length; i++) {
      var rowTicketId = existingRows[i][0];
      var rowEmail = (existingRows[i][4] || "").toString().trim().toLowerCase();
      if (rowEmail === emailLower) {
        return ContentService
          .createTextOutput(JSON.stringify({ "result": "success", "alreadyRegistered": true, "ticketId": rowTicketId }))
          .setMimeType(ContentService.MimeType.JSON);
      }
    }
  }

  var ticketId = data.ticketId || ("KQE-" + Math.floor(100000 + Math.random() * 900000));
  var timestamp = new Date().toLocaleString("en-IN", { timeZone: "Asia/Kolkata" });

  sheet.appendRow([
    timestamp,
    sanitizeSheetCell(ticketId),
    sanitizeSheetCell(data.eventTitle || "Agentic AI Webinar"),
    sanitizeSheetCell(data.eventId || "AGENTIC_AI_WEBINAR"),
    sanitizeSheetCell(data.fullName || ""),
    sanitizeSheetCell(data.email || ""),
    sanitizeSheetCell(data.phone || ""),
    sanitizeSheetCell(data.year || ""),
    sanitizeSheetCell(data.college || ""),
    sanitizeSheetCell(data.branch || ""),
    "REGISTERED (FREE - 1 DAY WEBINAR)"
  ]);

  sendWebinarConfirmationEmail(data, ticketId);

  return ContentService
    .createTextOutput(JSON.stringify({ "result": "success", "ticketId": ticketId, "row": sheet.getLastRow() }))
    .setMimeType(ContentService.MimeType.JSON);
}

function sendWebinarConfirmationEmail(data, ticketId) {
  try {
    if (!data.email) return;

    var fullName = escapeHtml(data.fullName || "Learner");
    var eventTitle = escapeHtml(data.eventTitle || "Agentic AI Webinar");
    var safeTicketId = escapeHtml(ticketId || "KQE-WEBINAR");
    var qrCodeUrl = "https://api.qrserver.com/v1/create-qr-code/?size=180x180&margin=6&data=" + encodeURIComponent(WHATSAPP_GROUP_URL);

    var subject = "🎉 Registration Confirmed: " + (data.eventTitle || "Agentic AI Webinar") + " (22 Dec 2026)";

    var htmlBody = `
    <!DOCTYPE html>
    <html lang="en">
    <head>
      <meta charset="UTF-8">
      <meta name="viewport" content="width=device-width, initial-scale=1.0">
      <meta http-equiv="X-UA-Compatible" content="IE=edge">
      <title>Registration Confirmed - Agentic AI Webinar</title>
      <style type="text/css">
        body, table, td, a { -webkit-text-size-adjust: 100%; -ms-text-size-adjust: 100%; }
        table, td { mso-table-lspace: 0pt; mso-table-rspace: 0pt; }
        img { -ms-interpolation-mode: bicubic; border: 0; outline: none; text-decoration: none; }
        @media only screen and (max-width: 600px) {
          .email-wrapper { padding: 12px 8px !important; }
          .email-card { border-radius: 12px !important; }
          .email-header { padding: 24px 16px !important; }
          .email-body { padding: 22px 16px !important; }
          .cta-button { display: block !important; width: 100% !important; box-sizing: border-box !important; text-align: center !important; }
          .info-label, .info-value { display: block !important; width: 100% !important; box-sizing: border-box !important; padding: 6px 14px !important; }
          .info-label { padding-bottom: 2px !important; border-bottom: none !important; font-size: 11px !important; text-transform: uppercase; }
          .info-value { padding-top: 2px !important; }
        }
      </style>
    </head>
    <body style="margin: 0; padding: 0; background-color: #EEF2FF; font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Arial, sans-serif; color: #1A1A2E;">
      <table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" style="background-color: #EEF2FF;">
        <tr>
          <td align="center" class="email-wrapper" style="padding: 28px 14px;">
            <table role="presentation" class="email-card" width="100%" cellpadding="0" cellspacing="0" border="0" style="max-width: 600px; width: 100%; background-color: #FFFFFF; border-radius: 16px; overflow: hidden; box-shadow: 0 8px 24px rgba(26, 115, 232, 0.12); border: 1px solid #E0E7FF;">

              <!-- Top Multi-Color Accent Bar -->
              <tr>
                <td>
                  <table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0">
                    <tr>
                      <td width="25%" height="5" style="background-color: #4285F4; font-size: 0; line-height: 0;">&nbsp;</td>
                      <td width="25%" height="5" style="background-color: #EA4335; font-size: 0; line-height: 0;">&nbsp;</td>
                      <td width="25%" height="5" style="background-color: #FBBC04; font-size: 0; line-height: 0;">&nbsp;</td>
                      <td width="25%" height="5" style="background-color: #34A853; font-size: 0; line-height: 0;">&nbsp;</td>
                    </tr>
                  </table>
                </td>
              </tr>

              <!-- Header with Logo -->
              <tr>
                <td class="email-header" align="center" style="background: linear-gradient(135deg, #1E3A8A 0%, #2563EB 55%, #0D9488 100%); background-color: #1E3A8A; padding: 30px 24px; text-align: center;">
                  <table role="presentation" cellpadding="0" cellspacing="0" border="0" align="center" style="margin: 0 auto 14px auto;">
                    <tr>
                      <td align="center" style="background-color: #FFFFFF; border-radius: 12px; padding: 8px 16px;">
                        <img src="` + BRAND_LOGO_URL + `" alt="Kaizen Q Events" width="150" style="display: block; max-width: 150px; height: auto;" />
                      </td>
                    </tr>
                  </table>
                  <h1 style="margin: 0; font-size: 24px; font-weight: 800; color: #FFFFFF; letter-spacing: 0.3px; line-height: 1.3;">` + eventTitle + `</h1>
                  <p style="margin: 6px 0 0 0; font-size: 13px; color: #DBEAFE; font-weight: 500;">1-Day Live Online Tech Talk &bull; Free Registration</p>
                </td>
              </tr>

              <!-- Body -->
              <tr>
                <td class="email-body" style="padding: 30px 26px;">
                  <p style="margin: 0 0 16px 0; font-size: 18px; font-weight: 700; color: #1A1A2E;">
                    Hello ` + fullName + `,
                  </p>

                  <!-- Confirmation Banner -->
                  <table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" style="background: linear-gradient(135deg, #ECFDF5 0%, #E0F2FE 100%); background-color: #ECFDF5; border-left: 5px solid #10B981; border-radius: 10px; margin-bottom: 22px;">
                    <tr>
                      <td style="padding: 18px 18px;">
                        <h2 style="margin: 0 0 6px 0; font-size: 17px; font-weight: 800; color: #065F46;">🎉 Your Seat is Confirmed!</h2>
                        <p style="margin: 0; font-size: 14px; color: #064E3B; line-height: 1.6;">
                          Welcome to <strong>` + eventTitle + `</strong>! Get ready to explore how AI agents think, plan, call tools, and solve real-world problems.
                        </p>
                      </td>
                    </tr>
                  </table>

                  <!-- Event Details Card -->
                  <table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" style="border-collapse: collapse; margin-bottom: 22px; border: 1px solid #E2E8F0; border-radius: 12px; overflow: hidden;">
                    <tr>
                      <td colspan="2" style="padding: 12px 16px; background-color: #F8FAFC; border-bottom: 1px solid #E2E8F0; font-size: 12px; font-weight: 800; letter-spacing: 0.7px; text-transform: uppercase; color: #475569;">
                        Event Pass &amp; Schedule Summary
                      </td>
                    </tr>
                    <tr>
                      <td class="info-label" style="padding: 11px 16px; border-bottom: 1px solid #F1F5F9; color: #64748B; font-size: 13px; font-weight: 600; width: 38%;">Ticket ID</td>
                      <td class="info-value" style="padding: 11px 16px; border-bottom: 1px solid #F1F5F9; color: #1D4ED8; font-size: 14px; font-weight: 700; font-family: 'Courier New', monospace;">` + safeTicketId + `</td>
                    </tr>
                    <tr>
                      <td class="info-label" style="padding: 11px 16px; border-bottom: 1px solid #F1F5F9; color: #64748B; font-size: 13px; font-weight: 600; width: 38%;">📅 Date</td>
                      <td class="info-value" style="padding: 11px 16px; border-bottom: 1px solid #F1F5F9; color: #1E293B; font-size: 14px; font-weight: 600;">Tuesday, 22 December 2026 (1 Day)</td>
                    </tr>
                    <tr>
                      <td class="info-label" style="padding: 11px 16px; border-bottom: 1px solid #F1F5F9; color: #64748B; font-size: 13px; font-weight: 600; width: 38%;">⏰ Time</td>
                      <td class="info-value" style="padding: 11px 16px; border-bottom: 1px solid #F1F5F9; color: #1E293B; font-size: 14px; font-weight: 600;">Evening 06:00 PM – 08:00 PM IST</td>
                    </tr>
                    <tr>
                      <td class="info-label" style="padding: 11px 16px; border-bottom: 1px solid #F1F5F9; color: #64748B; font-size: 13px; font-weight: 600; width: 38%;">💻 Mode</td>
                      <td class="info-value" style="padding: 11px 16px; border-bottom: 1px solid #F1F5F9; color: #1E293B; font-size: 14px; font-weight: 600;">Live Online (Google Meet / Zoom)</td>
                    </tr>
                    <tr>
                      <td class="info-label" style="padding: 11px 16px; border-bottom: 1px solid #F1F5F9; color: #64748B; font-size: 13px; font-weight: 600; width: 38%;">🎁 Benefit</td>
                      <td class="info-value" style="padding: 11px 16px; border-bottom: 1px solid #F1F5F9; color: #059669; font-size: 14px; font-weight: 700;">Participation Certificate Included</td>
                    </tr>
                    <tr>
                      <td class="info-label" style="padding: 11px 16px; color: #64748B; font-size: 13px; font-weight: 600; width: 38%;">🎟️ Admission</td>
                      <td class="info-value" style="padding: 11px 16px; color: #059669; font-size: 14px; font-weight: 700;">FREE (₹0)</td>
                    </tr>
                  </table>

                  <!-- WhatsApp CTA + QR Card -->
                  <table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" style="background: linear-gradient(135deg, #FFFBEB 0%, #FEF3C7 100%); background-color: #FFFBEB; border: 1px solid #FCD34D; border-radius: 12px; margin-bottom: 22px;">
                    <tr>
                      <td align="center" style="padding: 24px 18px; text-align: center;">
                        <h3 style="margin: 0 0 8px 0; font-size: 18px; font-weight: 800; color: #B45309;">📱 Action Required: Join WhatsApp Group</h3>
                        <p style="margin: 0 0 18px 0; font-size: 14px; color: #78350F; line-height: 1.55;">
                          Meeting links, live demo resources, and Participation Certificate updates will be shared in our official WhatsApp group.
                        </p>
                        <table role="presentation" cellpadding="0" cellspacing="0" border="0" align="center" style="margin: 0 auto;">
                          <tr>
                            <td align="center" bgcolor="#25D366" style="border-radius: 50px; box-shadow: 0 4px 12px rgba(37, 211, 102, 0.35);">
                              <a href="` + WHATSAPP_GROUP_URL + `" target="_blank" class="cta-button" style="display: inline-block; background-color: #25D366; color: #FFFFFF; padding: 14px 30px; text-decoration: none; border-radius: 50px; font-weight: 800; font-size: 15px; line-height: 1.2;">
                                Join WhatsApp Group Now
                              </a>
                            </td>
                          </tr>
                        </table>
                        <p style="margin: 20px 0 10px 0; font-size: 13px; font-weight: 600; color: #92400E;">Or scan this QR code to join:</p>
                        <table role="presentation" cellpadding="0" cellspacing="0" border="0" align="center" style="margin: 0 auto;">
                          <tr>
                            <td align="center" style="background-color: #FFFFFF; padding: 10px; border-radius: 12px; border: 2px solid #F59E0B;">
                              <img src="` + qrCodeUrl + `" alt="Agentic AI Webinar WhatsApp QR Code" width="160" height="160" style="display: block; width: 160px; height: 160px; max-width: 100%; border-radius: 6px;" />
                            </td>
                          </tr>
                        </table>
                      </td>
                    </tr>
                  </table>

                  <!-- Closing Tagline -->
                  <table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" style="background-color: #F8FAFC; border-radius: 10px; border: 1px solid #E2E8F0;">
                    <tr>
                      <td align="center" style="padding: 18px 16px; text-align: center;">
                        <p style="margin: 0 0 4px 0; font-size: 15px; font-weight: 800; color: #1E40AF;">🔥 Real Agents. Real Skills. Real You.</p>
                        <p style="margin: 0; font-size: 13px; color: #64748B;">See you live on 22 December 2026 at 6:00 PM IST!</p>
                      </td>
                    </tr>
                  </table>
                </td>
              </tr>

              <!-- Footer -->
              <tr>
                <td align="center" style="background-color: #F1F5F9; padding: 18px 20px; text-align: center; border-top: 1px solid #E2E8F0;">
                  <p style="margin: 0 0 4px 0; font-size: 12px; color: #64748B;">
                    &copy; ` + new Date().getFullYear() + ` Kaizen Q Events. All rights reserved.
                  </p>
                  <p style="margin: 0; font-size: 12px;">
                    <a href="https://kaizenqevents.click" target="_blank" style="color: #2563EB; text-decoration: none; font-weight: 600;">kaizenqevents.click</a>
                  </p>
                </td>
              </tr>

            </table>
          </td>
        </tr>
      </table>
    </body>
    </html>
    `;

    MailApp.sendEmail({
      to: data.email,
      subject: subject,
      htmlBody: htmlBody
    });
  } catch (e) {
    console.log("Webinar confirmation email failed", e);
  }
}
