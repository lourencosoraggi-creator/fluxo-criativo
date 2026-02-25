// ============================================================================
// Google Apps Script to Monitor Emails and Send WhatsApp via Evolution API
// ============================================================================

// --- Configuration ---
// Replace these with your actual Evolution API details
const EVOLUTION_API_URL = 'https://api.seudominio.com'; // Base URL of your Evolution API
const EVOLUTION_API_KEY = 'YOUR_API_KEY'; // Your API Key (Global or Instance specific)
const INSTANCE_NAME = 'YOUR_INSTANCE_NAME'; // The name of the instance in Evolution API

// The subject line to search for
const TARGET_SUBJECT = 'Novo trial criado na Atendente.AI';

// Your WhatsApp number (sender context, if needed for logs or specific routing)
const MY_NUMBER = '5511982429745';

// --- Main Function ---
function monitorEmails() {
  // Search for unread threads with the specific subject
  // "is:unread" ensures we don't process old emails
  // "subject:..." targets the specific email
  const query = `subject:"${TARGET_SUBJECT}" is:unread`;
  const threads = GmailApp.search(query);

  if (threads.length === 0) {
    Logger.log('No new emails found.');
    return;
  }

  Logger.log(`Found ${threads.length} new thread(s).`);

  threads.forEach(thread => {
    const messages = thread.getMessages();

    messages.forEach(message => {
      if (message.isUnread()) {
        const body = message.getPlainBody(); // Get text content
        const extractedData = extractLeadInfo(body);

        if (extractedData) {
          const { name, phone } = extractedData;
          Logger.log(`Processing lead: ${name}, Phone: ${phone}`);

          // Send the WhatsApp message
          const success = sendWhatsAppMessage(name, phone);

          if (success) {
             // Mark as read only if successful to avoid losing leads on error
             message.markRead();
             Logger.log(`Email marked as read for ${name}.`);
          }
        } else {
          Logger.log('Could not extract Name or Phone from email body.');
          // Optional: Mark as read or label as "Failed" to avoid infinite retry loop
          // message.markRead();
        }
      }
    });
  });
}

// --- Helper Functions ---

/**
 * Extracts Name and Phone from the email body using Regex.
 * Adjust the regex patterns based on the actual email format.
 */
function extractLeadInfo(body) {
  // Regex to find Name (e.g., "Nome: João Silva" or "Name: João Silva")
  // Case insensitive, looks for "Nome" or "Name", followed by optional colon/whitespace, then captures the rest of the line.
  const nameRegex = /(?:Nome|Name)\s*[:\-]?\s*(.+)/i;

  // Regex to find Phone (e.g., "Telefone: +55 11 99999-9999" or "Celular: ...")
  // Looks for "Telefone", "Phone", "Celular", "Whatsapp", followed by optional colon/whitespace,
  // then captures digits, spaces, plus signs, dashes, or parentheses.
  const phoneRegex = /(?:Telefone|Phone|Celular|Whatsapp)\s*[:\-]?\s*([\d\+\-\(\)\s]+)/i;

  const nameMatch = body.match(nameRegex);
  const phoneMatch = body.match(phoneRegex);

  if (nameMatch && phoneMatch) {
    return {
      name: nameMatch[1].trim(),
      phone: phoneMatch[1].trim()
    };
  }

  return null;
}

/**
 * Formats the phone number to E.164 format (only digits) for Evolution API.
 * Assumes Brazilian numbers (adds 55 if missing and length suggests it).
 */
function formatPhoneNumber(phone) {
  // Remove non-numeric characters
  let cleanPhone = phone.replace(/\D/g, '');

  // Check if it starts with 55 (Brazil country code).
  // If not, and it's a mobile length (10 or 11 digits), add 55.
  if (!cleanPhone.startsWith('55') && (cleanPhone.length === 10 || cleanPhone.length === 11)) {
    cleanPhone = '55' + cleanPhone;
  }

  // Evolution API typically expects the number @s.whatsapp.net
  // But often just the number in the JSON body is enough depending on the endpoint version.
  // We will return just the digits here.
  return cleanPhone;
}

/**
 * Sends a WhatsApp message using the Evolution API.
 */
function sendWhatsAppMessage(name, rawPhone) {
  const phone = formatPhoneNumber(rawPhone);
  const messageText = `Olá ${name}! Aqui é Lourenço da Atendente.ai. Tudo bem com você?`;

  // Endpoint for sending text messages
  // Common Evolution API v1/v2 endpoint structure: /message/sendText/{instance}
  const url = `${EVOLUTION_API_URL}/message/sendText/${INSTANCE_NAME}`;

  const payload = {
    number: phone, // or "remoteJid": `${phone}@s.whatsapp.net` depending on version
    text: messageText,
    linkPreview: false
  };

  const options = {
    method: 'post',
    contentType: 'application/json',
    headers: {
      'apikey': EVOLUTION_API_KEY
    },
    payload: JSON.stringify(payload),
    muteHttpExceptions: true // Prevents script from crashing on 4xx/5xx errors so we can log them
  };

  try {
    const response = UrlFetchApp.fetch(url, options);
    const responseCode = response.getResponseCode();
    const responseBody = response.getContentText();

    if (responseCode === 200 || responseCode === 201) {
      Logger.log(`Message sent successfully to ${phone}.`);
      return true;
    } else {
      Logger.log(`Failed to send message. Code: ${responseCode}, Body: ${responseBody}`);
      return false;
    }
  } catch (e) {
    Logger.log(`Error sending message: ${e.message}`);
    return false;
  }
}
