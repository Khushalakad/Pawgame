/**
 * Multi-Provider Mobile SMS OTP Dispatcher
 * Supports Twilio, Fast2SMS (India), MSG91, Textbelt, and generic SMS Webhooks.
 * Automatically falls back to sandbox mode if no provider credentials are set in backend/.env.
 */

function formatE164(rawPhone, normPhone) {
  const trimmed = String(rawPhone || '').trim();
  if (trimmed.startsWith('+')) {
    return `+${trimmed.replace(/\D/g, '')}`;
  }
  const digits = String(rawPhone || normPhone || '').replace(/\D/g, '');
  if (digits.length === 10) {
    const defaultCc = (process.env.DEFAULT_COUNTRY_CODE || '+91').replace(/\D/g, '');
    return `+${defaultCc}${digits}`;
  }
  return `+${digits}`;
}

async function dispatchSmsOtp(rawPhone, normPhone, otpCode) {
  const e164Phone = formatE164(rawPhone, normPhone);
  const messageText = `Your 365 SLOTS verification OTP is ${otpCode}. Valid for 5 minutes. Do not share this code.`;

  // 1. Twilio Programmable SMS (Global)
  const twilioSid = (process.env.TWILIO_ACCOUNT_SID || '').trim();
  const twilioAuth = (process.env.TWILIO_AUTH_TOKEN || '').trim();
  const twilioFrom = (
    process.env.TWILIO_FROM_NUMBER ||
    process.env.TWILIO_PHONE_NUMBER ||
    process.env.TWILIO_NUMBER ||
    ''
  ).trim();
  if (twilioSid && twilioAuth && twilioFrom) {
    const body = new URLSearchParams({
      To: e164Phone,
      From: twilioFrom,
      Body: messageText
    });
    const res = await fetch(`https://api.twilio.com/2010-04-01/Accounts/${twilioSid}/Messages.json`, {
      method: 'POST',
      headers: {
        Authorization: `Basic ${Buffer.from(`${twilioSid}:${twilioAuth}`).toString('base64')}`,
        'Content-Type': 'application/x-www-form-urlencoded'
      },
      body
    });
    const payload = await res.json().catch(() => ({}));
    if (!res.ok) {
      throw new Error(`Twilio SMS error: ${payload.message || res.statusText}`);
    }
    return { smsSent: true, provider: 'twilio', to: e164Phone, includeDevOtp: false };
  }

  // 2. Fast2SMS OTP Route (India +91)
  const fast2SmsKey = process.env.FAST2SMS_API_KEY;
  if (fast2SmsKey) {
    const local10 = String(normPhone || '').slice(-10);
    const res = await fetch('https://www.fast2sms.com/dev/bulkV2', {
      method: 'POST',
      headers: {
        authorization: fast2SmsKey,
        'Content-Type': 'application/json'
      },
      body: JSON.stringify({
        route: process.env.FAST2SMS_ROUTE || 'otp',
        variables_values: otpCode,
        flash: 0,
        numbers: local10
      })
    });
    const payload = await res.json().catch(() => ({}));
    if (!res.ok || payload.return === false) {
      throw new Error(`Fast2SMS error: ${payload.message || res.statusText}`);
    }
    return { smsSent: true, provider: 'fast2sms', to: e164Phone, includeDevOtp: false };
  }

  // 3. MSG91 OTP v5 API
  const msg91Key = process.env.MSG91_AUTH_KEY;
  const msg91Template = process.env.MSG91_TEMPLATE_ID;
  if (msg91Key && msg91Template) {
    const mobileNo = e164Phone.replace(/\D/g, '');
    const res = await fetch('https://control.msg91.com/api/v5/otp', {
      method: 'POST',
      headers: {
        authkey: msg91Key,
        'Content-Type': 'application/json'
      },
      body: JSON.stringify({
        template_id: msg91Template,
        mobile: mobileNo,
        otp: otpCode
      })
    });
    const payload = await res.json().catch(() => ({}));
    if (!res.ok || payload.type === 'error') {
      throw new Error(`MSG91 SMS error: ${payload.message || res.statusText}`);
    }
    return { smsSent: true, provider: 'msg91', to: e164Phone, includeDevOtp: false };
  }

  // 4. Textbelt SMS API
  const textbeltKey = process.env.TEXTBELT_KEY;
  if (textbeltKey) {
    const res = await fetch('https://textbelt.com/text', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        phone: e164Phone,
        message: messageText,
        key: textbeltKey
      })
    });
    const payload = await res.json().catch(() => ({}));
    if (!res.ok || !payload.success) {
      throw new Error(`Textbelt SMS error: ${payload.error || res.statusText}`);
    }
    return { smsSent: true, provider: 'textbelt', to: e164Phone, includeDevOtp: false };
  }

  // 5. Generic Custom SMS Webhook
  const webhookUrl = process.env.SMS_WEBHOOK_URL;
  if (webhookUrl) {
    const headers = { 'Content-Type': 'application/json' };
    if (process.env.SMS_WEBHOOK_AUTH) {
      headers.Authorization = process.env.SMS_WEBHOOK_AUTH;
    }
    const res = await fetch(webhookUrl, {
      method: 'POST',
      headers,
      body: JSON.stringify({ phone: e164Phone, normPhone, otp: otpCode, message: messageText })
    });
    if (!res.ok) {
      throw new Error(`SMS Webhook error: ${res.status} ${res.statusText}`);
    }
    return { smsSent: true, provider: 'webhook', to: e164Phone, includeDevOtp: false };
  }

  // Sandbox Fallback (no external SMS key configured yet)
  console.log(`[Pawgame OTP Sandbox] Mobile ${e164Phone} -> Code: ${otpCode}`);
  return { smsSent: false, provider: 'sandbox', to: e164Phone, includeDevOtp: true };
}

function getConfiguredSmsProvider() {
  const sid = (process.env.TWILIO_ACCOUNT_SID || '').trim();
  const auth = (process.env.TWILIO_AUTH_TOKEN || '').trim();
  const from = (
    process.env.TWILIO_FROM_NUMBER ||
    process.env.TWILIO_PHONE_NUMBER ||
    process.env.TWILIO_NUMBER ||
    ''
  ).trim();
  if (sid && auth && from) {
    return 'twilio';
  }
  if (process.env.FAST2SMS_API_KEY) return 'fast2sms';
  if (process.env.MSG91_AUTH_KEY && process.env.MSG91_TEMPLATE_ID) return 'msg91';
  if (process.env.TEXTBELT_KEY) return 'textbelt';
  if (process.env.SMS_WEBHOOK_URL) return 'webhook';
  return 'sandbox';
}

module.exports = {
  formatE164,
  dispatchSmsOtp,
  getConfiguredSmsProvider
};
