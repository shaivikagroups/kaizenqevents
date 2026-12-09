/**
 * KQE Events — Google Apps Script for Automated Google Sheet Registration & Cashfree Payments
 * 
 * INSTRUCTIONS TO SET UP:
 * 1. Open Google Sheets (https://sheets.new).
 * 2. Rename the first sheet tab to "Registrations".
 * 3. In Google Sheets menu, click: Extensions -> Apps Script.
 * 4. Replace all code in the editor with this script.
 * 5. Go to Project Settings (Gear icon) -> Script Properties:
 *    Add AppID = <Your Cashfree App ID>
 *    Add Secret Key = <Your Cashfree Secret Key>
 * 6. Click "Deploy" -> "New deployment" (or "Manage deployments" -> Edit -> "New version").
 * 7. Select type: "Web app".
 * 8. Set "Execute as": "Me".
 * 9. Set "Who has access": "Anyone" (Crucial so website can submit data).
 * 10. Click "Deploy", authorize permissions, and copy the Web App URL!
 */

var CASHFREE_API_VERSION = "2023-08-01";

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
  function getCashfreeConfig() {
    var props = PropertiesService.getScriptProperties();
    var appId = props.getProperty('AppID') || props.getProperty('CASHFREE_APP_ID');
    var secretKey = props.getProperty('Secret Key') || props.getProperty('CASHFREE_SECRET_KEY');

    if (!appId || !secretKey) {
      throw new Error("Cashfree credentials (AppID / Secret Key) missing from Script Properties");
    }

    appId = appId.trim();
    secretKey = secretKey.trim();
    var baseUrl = secretKey.indexOf('_test_') !== -1
      ? "https://sandbox.cashfree.com/pg/orders"
      : "https://api.cashfree.com/pg/orders";

    return {
      appId: appId,
      secretKey: secretKey,
      baseUrl: baseUrl
    };
  }

function doPost(e) {
  try {
    var data = JSON.parse(e.postData.contents);
    var action = data.action;

    if (action === 'createOrder') {
      return handleCreateOrder(data);
    } else if (action === 'verifyPayment') {
      return handleVerifyPayment(data);
    } else {
      // Default to standard free registration
      return handleRegistration(data);
    }

  } catch (error) {
    return ContentService
      .createTextOutput(JSON.stringify({ "result": "error", "error": error.toString() }))
      .setMimeType(ContentService.MimeType.JSON);
  }
}

function handleCreateOrder(data) {
  var courseId = data.eventId;

  // Authoritative server-side price based on course
  var amount = courseId === 'AGENTIC_AI' ? 299 : 149;
  var cf = getCashfreeConfig();

  var cleanPhone = (data.phone || "").toString().replace(/\D/g, "").slice(-10);
  if (cleanPhone.length < 10) {
    cleanPhone = "9999999999";
  }

  var rawCustomerId = (data.email || cleanPhone || ("cust_" + new Date().getTime())).toString();
  var customerId = rawCustomerId.replace(/[^a-zA-Z0-9_-]/g, "_").substring(0, 50);
  var orderId = "order_" + new Date().getTime() + "_" + Math.floor(100 + Math.random() * 900);

  var returnUrl = (data.returnUrl && data.returnUrl.toString().indexOf("https://") === 0)
    ? data.returnUrl.toString()
    : "https://kaizenqevents.click";

  // Create Cashfree Order
  var payload = {
    "order_id": orderId,
    "order_amount": amount,
    "order_currency": "INR",
    "customer_details": {
      "customer_id": customerId,
      "customer_name": (data.fullName || "Participant").toString().substring(0, 100),
      "customer_email": (data.email || "participant@kaizenqevents.click").toString(),
      "customer_phone": cleanPhone
    },
    "order_meta": {
      "return_url": returnUrl
    },
    "order_note": "Registration for " + (data.eventTitle || courseId || "KQE Event")
  };

  var options = {
    "method": "post",
    "headers": {
      "x-client-id": cf.appId,
      "x-client-secret": cf.secretKey,
      "x-api-version": CASHFREE_API_VERSION
    },
    "contentType": "application/json",
    "payload": JSON.stringify(payload),
    "muteHttpExceptions": true
  };

  var response = UrlFetchApp.fetch(cf.baseUrl, options);
  var statusCode = response.getResponseCode();
  var orderResult = JSON.parse(response.getContentText());

  if (statusCode < 200 || statusCode >= 300 || !orderResult.payment_session_id) {
    throw new Error(orderResult.message || "Failed to create Cashfree order");
  }

  return ContentService
    .createTextOutput(JSON.stringify({
      "result": "success",
      "orderId": orderResult.order_id,
      "paymentSessionId": orderResult.payment_session_id,
      "amount": amount
    }))
    .setMimeType(ContentService.MimeType.JSON);
}

function handleVerifyPayment(data) {
  var cf = getCashfreeConfig();
  var orderId = data.orderId || data.cashfree_order_id;

  if (!orderId) {
    throw new Error("Order ID is required for payment verification");
  }

  var fetchOptions = {
    "method": "get",
    "headers": {
      "x-client-id": cf.appId,
      "x-client-secret": cf.secretKey,
      "x-api-version": CASHFREE_API_VERSION
    },
    "muteHttpExceptions": true
  };

  var orderResponse = UrlFetchApp.fetch(cf.baseUrl + "/" + encodeURIComponent(orderId), fetchOptions);
  var orderResult = JSON.parse(orderResponse.getContentText());

  if (orderResult.order_status !== "PAID") {
    throw new Error("Payment not completed. Order status: " + (orderResult.order_status || "UNKNOWN"));
  }

  // Fetch Cashfree payment details to record cf_payment_id
  var paymentId = orderId;
  try {
    var paymentsResponse = UrlFetchApp.fetch(cf.baseUrl + "/" + encodeURIComponent(orderId) + "/payments", fetchOptions);
    var paymentsList = JSON.parse(paymentsResponse.getContentText());
    if (Array.isArray(paymentsList) && paymentsList.length > 0) {
      var paidTxn = paymentsList.filter(function (p) { return p.payment_status === "SUCCESS"; })[0] || paymentsList[0];
      if (paidTxn && paidTxn.cf_payment_id) {
        paymentId = String(paidTxn.cf_payment_id);
      }
    }
  } catch (e) {
    // Fallback to orderId if payments endpoint lookup fails
  }

  var paidAmount = orderResult.order_amount || data.amount || (data.eventId === 'AGENTIC_AI' ? 299 : 149);

  // Payment is verified, save to single "Registrations" sheet
  var ss = SpreadsheetApp.getActiveSpreadsheet();
  var regSheet = ss.getSheetByName("Registrations");
  if (!regSheet) {
    regSheet = ss.insertSheet("Registrations");
  }

  // Auto-create headers if sheet is empty
  if (regSheet.getLastRow() === 0) {
    regSheet.appendRow([
      "Timestamp", "Event Title", "Event ID", "Full Name", "Email", "Phone",
      "Year", "College", "Department", "Status", "Payment ID", "Order ID", "Amount", "Signature", "Coupon Code"
    ]);
  }

  regSheet.appendRow([
    new Date().toLocaleString("en-IN", { timeZone: "Asia/Kolkata" }),
    sanitizeSheetCell(data.eventTitle || ""),
    sanitizeSheetCell(data.eventId || ""),
    sanitizeSheetCell(data.fullName || ""),
    sanitizeSheetCell(data.email || ""),
    sanitizeSheetCell(data.phone || ""),
    sanitizeSheetCell(data.year || ""),
    sanitizeSheetCell(data.college || ""),
    sanitizeSheetCell(data.branch || ""),
    "PAID",
    sanitizeSheetCell(paymentId),
    sanitizeSheetCell(orderId),
    paidAmount,
    "CASHFREE_VERIFIED",
    sanitizeSheetCell(data.couponCode || "")
  ]);

  // Send the confirmation email
  sendRegistrationEmail(data, paymentId, orderId, paidAmount);

  return ContentService
    .createTextOutput(JSON.stringify({ "result": "success", "message": "Payment verified and registration saved.", "paymentId": paymentId }))
    .setMimeType(ContentService.MimeType.JSON);
}

function handleRegistration(data) {
  var ss = SpreadsheetApp.getActiveSpreadsheet();
  var sheet = ss.getSheetByName("Registrations") || ss.getActiveSheet();

  if (sheet.getLastRow() === 0) {
    sheet.appendRow([
      "Timestamp", "Event Title", "Event ID", "Full Name", "Email", "Phone",
      "Year", "College", "Department", "Status", "Payment ID", "Order ID", "Amount", "Signature", "Coupon Code"
    ]);
  }

  var status = "REGISTERED (FREE)";
  if (data.couponCode && data.couponCode.trim().toUpperCase() === "KQEAG2K27") {
    status = "REGISTERED (100% OFF VIA COUPON)";
  }

  sheet.appendRow([
    new Date().toLocaleString("en-IN", { timeZone: "Asia/Kolkata" }),
    sanitizeSheetCell(data.eventTitle || ""),
    sanitizeSheetCell(data.eventId || ""),
    sanitizeSheetCell(data.fullName || ""),
    sanitizeSheetCell(data.email || ""),
    sanitizeSheetCell(data.phone || ""),
    sanitizeSheetCell(data.year || ""),
    sanitizeSheetCell(data.college || ""),
    sanitizeSheetCell(data.branch || ""),
    status,
    "", "", "", "",
    sanitizeSheetCell(data.couponCode || "")
  ]);

  // Send the confirmation email
  sendRegistrationEmail(data, null, null, 0);

  return ContentService
    .createTextOutput(JSON.stringify({ "result": "success", "row": sheet.getLastRow() }))
    .setMimeType(ContentService.MimeType.JSON);
}

function doGet(e) {
  return ContentService.createTextOutput("KQE Registration & Payment Webhook Endpoint Active!");
}

function sendRegistrationEmail(data, paymentId, orderId, amount) {
  try {
    var eventTitle = escapeHtml(data.eventTitle || "Kaizen Q Workshop");
    var fullName = escapeHtml(data.fullName || "Learner");
    var safeOrderId = escapeHtml(orderId || "");
    var safePaymentId = escapeHtml(paymentId || "");
    var safeCoupon = escapeHtml(data.couponCode ? data.couponCode.trim().toUpperCase() : "FREE");
    var subject = "✅ Registration Confirmed - " + (data.eventTitle || "Kaizen Q Workshop");

    var whatsappLink = "https://chat.whatsapp.com/ExRCwpN5nB0ExDkvctSzYB?s=cl&p=a&mlu=4&ilr=4";
    var whatsappQR = "https://res.cloudinary.com/dwv8kc9vb/image/upload/v1790786082/GAKQEPC_QR_ywjoiq.jpg";

    var paymentDetailsHtml = "";
    if (paymentId) {
      paymentDetailsHtml = `
        <table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" style="border-collapse: collapse; margin-bottom: 24px; border: 1px solid #E8EAED; border-radius: 10px; overflow: hidden;">
          <tr>
            <td colspan="2" style="padding: 12px 16px; background-color: #F8F9FA; border-bottom: 1px solid #E8EAED; font-size: 12px; font-weight: 700; letter-spacing: 0.6px; text-transform: uppercase; color: #5F6368;">
              Payment Receipt
            </td>
          </tr>
          <tr>
            <td class="detail-label" style="padding: 12px 16px; border-bottom: 1px solid #F1F3F4; color: #5F6368; font-size: 14px; font-weight: 600; width: 38%; vertical-align: top;">Workshop</td>
            <td class="detail-value" style="padding: 12px 16px; border-bottom: 1px solid #F1F3F4; color: #1A1A2E; font-size: 14px; font-weight: 600; word-break: break-word;">` + eventTitle + `</td>
          </tr>
          <tr>
            <td class="detail-label" style="padding: 12px 16px; border-bottom: 1px solid #F1F3F4; color: #5F6368; font-size: 14px; font-weight: 600; width: 38%; vertical-align: top;">Order ID</td>
            <td class="detail-value" style="padding: 12px 16px; border-bottom: 1px solid #F1F3F4; color: #1A1A2E; font-size: 14px; font-family: 'Courier New', monospace; word-break: break-all;">` + safeOrderId + `</td>
          </tr>
          <tr>
            <td class="detail-label" style="padding: 12px 16px; border-bottom: 1px solid #F1F3F4; color: #5F6368; font-size: 14px; font-weight: 600; width: 38%; vertical-align: top;">Payment ID</td>
            <td class="detail-value" style="padding: 12px 16px; border-bottom: 1px solid #F1F3F4; color: #1A1A2E; font-size: 14px; font-family: 'Courier New', monospace; word-break: break-all;">` + safePaymentId + `</td>
          </tr>
          <tr>
            <td class="detail-label" style="padding: 12px 16px; color: #5F6368; font-size: 14px; font-weight: 600; width: 38%; vertical-align: top;">Amount Paid</td>
            <td class="detail-value" style="padding: 12px 16px; color: #188038; font-size: 15px; font-weight: 700;">₹` + (amount || 0) + `</td>
          </tr>
        </table>
      `;
    } else {
      paymentDetailsHtml = `
        <table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" style="border-collapse: collapse; margin-bottom: 24px; background-color: #E8F0FE; border-left: 4px solid #1A73E8; border-radius: 6px;">
          <tr>
            <td style="padding: 14px 16px; color: #174EA6; font-size: 14px; font-weight: 600; line-height: 1.5;">
              Status: 100% Scholarship / Coupon Applied (` + safeCoupon + `)
            </td>
          </tr>
        </table>
      `;
    }

    var htmlBody = `
    <!DOCTYPE html>
    <html lang="en">
    <head>
      <meta charset="UTF-8">
      <meta name="viewport" content="width=device-width, initial-scale=1.0">
      <meta http-equiv="X-UA-Compatible" content="IE=edge">
      <title>Registration Confirmed - Kaizen Q Events</title>
      <style type="text/css">
        body, table, td, a { -webkit-text-size-adjust: 100%; -ms-text-size-adjust: 100%; }
        table, td { mso-table-lspace: 0pt; mso-table-rspace: 0pt; }
        img { -ms-interpolation-mode: bicubic; border: 0; outline: none; text-decoration: none; }
        @media only screen and (max-width: 600px) {
          .email-wrapper { padding: 12px 8px !important; }
          .email-card { border-radius: 10px !important; }
          .email-header { padding: 24px 18px !important; }
          .email-header h1 { font-size: 22px !important; }
          .email-body { padding: 24px 18px !important; }
          .cta-button { display: block !important; width: 100% !important; box-sizing: border-box !important; padding: 14px 16px !important; text-align: center !important; }
          .detail-label, .detail-value { display: block !important; width: 100% !important; box-sizing: border-box !important; padding: 8px 14px !important; }
          .detail-label { padding-bottom: 2px !important; border-bottom: none !important; font-size: 12px !important; text-transform: uppercase; }
          .detail-value { padding-top: 2px !important; }
        }
      </style>
    </head>
    <body style="margin: 0; padding: 0; background-color: #F4F6F9; font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Arial, sans-serif; color: #1A1A2E;">
      <table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" style="background-color: #F4F6F9;">
        <tr>
          <td align="center" class="email-wrapper" style="padding: 28px 16px;">
            <table role="presentation" class="email-card" width="100%" cellpadding="0" cellspacing="0" border="0" style="max-width: 600px; width: 100%; background-color: #FFFFFF; border-radius: 14px; overflow: hidden; box-shadow: 0 4px 18px rgba(16, 24, 40, 0.06); border: 1px solid #E8EAED;">
              
              <!-- Header -->
              <tr>
                <td class="email-header" align="center" style="background: linear-gradient(135deg, #1E3C72 0%, #2A5298 100%); background-color: #1E3C72; padding: 32px 24px; text-align: center;">
                  <h1 style="margin: 0; font-size: 26px; font-weight: 700; letter-spacing: 0.4px; color: #FFFFFF; line-height: 1.25;">Kaizen Q Events</h1>
                  <p style="margin: 6px 0 0 0; font-size: 13px; color: #DCE6F7; letter-spacing: 0.3px;">Tech Events, Bootcamps &amp; Workshops</p>
                </td>
              </tr>

              <!-- Body -->
              <tr>
                <td class="email-body" style="padding: 32px 28px;">
                  <p style="margin: 0 0 18px 0; font-size: 18px; font-weight: 600; color: #1A1A2E; line-height: 1.4;">
                    Hello ` + fullName + `,
                  </p>

                  <!-- Confirmation Banner -->
                  <table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" style="background-color: #E6F4EA; border-left: 4px solid #34A853; border-radius: 8px; margin-bottom: 24px;">
                    <tr>
                      <td style="padding: 18px 18px;">
                        <h2 style="margin: 0 0 6px 0; font-size: 17px; font-weight: 700; color: #137333; line-height: 1.35;">🎉 Registration Confirmed!</h2>
                        <p style="margin: 0; font-size: 14px; color: #1E4620; line-height: 1.6;">
                          You are officially registered for <strong>` + eventTitle + `</strong>. We are excited to have you join us.
                        </p>
                      </td>
                    </tr>
                  </table>

                  <!-- Payment / Status Details -->
                  ` + paymentDetailsHtml + `

                  <!-- WhatsApp CTA Card -->
                  <table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" style="background-color: #FFFBEB; border: 1px solid #FDE68A; border-radius: 10px; margin-bottom: 24px;">
                    <tr>
                      <td align="center" style="padding: 24px 20px; text-align: center;">
                        <h3 style="margin: 0 0 8px 0; font-size: 18px; font-weight: 700; color: #B45309; line-height: 1.35;">📱 Action Required: Join WhatsApp Group</h3>
                        <p style="margin: 0 0 20px 0; font-size: 14px; color: #78350F; line-height: 1.55;">
                          All workshop updates, live session links, and resources will be shared in our official WhatsApp community.
                        </p>
                        <table role="presentation" cellpadding="0" cellspacing="0" border="0" align="center" style="margin: 0 auto;">
                          <tr>
                            <td align="center" bgcolor="#25D366" style="border-radius: 50px;">
                              <a href="` + whatsappLink + `" target="_blank" class="cta-button" style="display: inline-block; background-color: #25D366; color: #FFFFFF; padding: 13px 28px; text-decoration: none; border-radius: 50px; font-weight: 700; font-size: 15px; line-height: 1.2;">
                                Join WhatsApp Group Now
                              </a>
                            </td>
                          </tr>
                        </table>
                        <p style="margin: 20px 0 12px 0; font-size: 13px; color: #92400E;">Or scan the QR code below:</p>
                        <img src="` + whatsappQR + `" alt="WhatsApp Group QR Code" width="150" height="150" style="display: block; margin: 0 auto; width: 150px; height: 150px; max-width: 100%; border-radius: 10px; border: 2px solid #FCD34D;">
                      </td>
                    </tr>
                  </table>

                  <!-- Welcome Card -->
                  <table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" style="background-color: #F8F9FA; border-radius: 10px; border: 1px solid #E8EAED;">
                    <tr>
                      <td align="center" style="padding: 20px 18px; text-align: center;">
                        <h3 style="margin: 0 0 8px 0; font-size: 16px; font-weight: 700; color: #1A73E8;">Welcome to the Kaizen Q Family! 🚀</h3>
                        <p style="margin: 0; font-size: 14px; color: #5F6368; line-height: 1.6;">
                          Get ready to elevate your career, master new technologies, and build real-world AI systems with us.
                        </p>
                      </td>
                    </tr>
                  </table>
                </td>
              </tr>

              <!-- Footer -->
              <tr>
                <td align="center" style="background-color: #F8F9FA; padding: 18px 20px; text-align: center; border-top: 1px solid #E8EAED;">
                  <p style="margin: 0 0 4px 0; font-size: 12px; color: #5F6368;">
                    &copy; ` + new Date().getFullYear() + ` Kaizen Q Events. All rights reserved.
                  </p>
                  <p style="margin: 0; font-size: 12px;">
                    <a href="https://kaizenqevents.click" target="_blank" style="color: #1A73E8; text-decoration: none;">kaizenqevents.click</a>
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

    if (data.email) {
      MailApp.sendEmail({
        to: data.email,
        subject: subject,
        htmlBody: htmlBody
      });
    }
  } catch (e) {
    console.log("Email failed", e);
  }
}
