/**
 * Free & Multi-Channel Mobile OTP Dispatcher
 * Free Mobile Tools Supported:
 *   1. TextBee.dev (Free 300 SMS/mo via Android Phone SIM - no credit card)
 *   2. httpSMS (Free real SMS via your own Android SIM card - no credit card)
 *   3. ntfy.sh (100% free unlimited mobile push notifications - zero API key needed)
 *   4. Textbelt Free Tier (1 free SMS/day via key=textbelt - zero signup)
 *   5. Telegram Bot (100% free unlimited mobile OTP delivery)
 * Plus Fast2SMS, MSG91, Custom Webhook, Twilio, Resend Email, and Built-in Instant Web OTP failover.
 */

let runtimeOtpGateway = {
  activeProvider: 'auto'
};

function setRuntimeOtpGateway(cfg = {}) {
  if (!cfg || typeof cfg !== 'object') return;
  runtimeOtpGateway = { ...runtimeOtpGateway, ...cfg };
}

function getRuntimeOtpGateway() {
  return { ...runtimeOtpGateway };
}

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

function mergeGatewayConfig(dbGateway = {}) {
  const g = { ...runtimeOtpGateway, ...(dbGateway || {}) };
  return {
    activeProvider: (g.activeProvider || process.env.OTP_PROVIDER || 'auto').trim().toLowerCase(),
    textbeeApiKey: (g.textbeeApiKey || process.env.TEXTBEE_API_KEY || '').trim(),
    textbeeDeviceId: (g.textbeeDeviceId || process.env.TEXTBEE_DEVICE_ID || '').trim(),
    httpsmsApiKey: (g.httpsmsApiKey || process.env.HTTPSMS_API_KEY || '').trim(),
    httpsmsFrom: (g.httpsmsFrom || process.env.HTTPSMS_FROM || '').trim(),
    ntfyTopic: (g.ntfyTopic || process.env.NTFY_TOPIC || '').trim(),
    telegramBotToken: (g.telegramBotToken || process.env.TELEGRAM_BOT_TOKEN || '').trim(),
    telegramChatId: (g.telegramChatId || process.env.TELEGRAM_CHAT_ID || '').trim(),
    fast2smsApiKey: (g.fast2smsApiKey || process.env.FAST2SMS_API_KEY || '').trim(),
    textbeltKey: (g.textbeltKey || process.env.TEXTBELT_KEY || '').trim()
  };
}

async function tryTextBee(e164Phone, messageText, cfg) {
  if (!cfg.textbeeApiKey) return null;
  const body = {
    recipients: [e164Phone],
    message: messageText
  };
  if (cfg.textbeeDeviceId) {
    body.deviceId = cfg.textbeeDeviceId;
  }
  const res = await fetch('https://api.textbee.dev/api/v1/gateway/send-sms', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      'x-api-key': cfg.textbeeApiKey
    },
    body: JSON.stringify(body)
  });
  const payload = await res.json().catch(() => ({}));
  if (!res.ok || payload.success === false) {
    throw new Error(`TextBee SMS error: ${payload.message || payload.error || res.statusText}`);
  }
  return { smsSent: true, otpDelivered: true, provider: 'textbee', to: e164Phone, includeDevOtp: false };
}

async function tryHttpSms(e164Phone, messageText, cfg) {
  if (!cfg.httpsmsApiKey || !cfg.httpsmsFrom) return null;
  const fromE164 = formatE164(cfg.httpsmsFrom, cfg.httpsmsFrom);
  const res = await fetch('https://api.httpsms.com/v1/messages/send', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      'x-api-key': cfg.httpsmsApiKey
    },
    body: JSON.stringify({
      content: messageText,
      from: fromE164,
      to: e164Phone
    })
  });
  const payload = await res.json().catch(() => ({}));
  if (!res.ok || payload.status === 'error') {
    throw new Error(`httpSMS error: ${payload.message || res.statusText}`);
  }
  return { smsSent: true, otpDelivered: true, provider: 'httpsms', to: e164Phone, includeDevOtp: false };
}

async function tryNtfyPush(e164Phone, normPhone, otpCode, messageText, cfg, forceDefaultTopic = false) {
  const rawTopic = cfg.ntfyTopic || (forceDefaultTopic ? `365slots-otp-${String(normPhone || '').slice(-10)}` : '');
  const cleanTopic = rawTopic.replace(/[^a-zA-Z0-9_-]/g, '');
  if (!cleanTopic) return null;

  const ntfyUrl = `https://ntfy.sh/${cleanTopic}`;
  const res = await fetch(ntfyUrl, {
    method: 'POST',
    headers: {
      Title: `365 SLOTS OTP: ${otpCode}`,
      Priority: 'high',
      Tags: 'key,iphone'
    },
    body: `Mobile: ${e164Phone}\n${messageText}`
  });
  if (!res.ok) {
    throw new Error(`ntfy push error: ${res.status} ${res.statusText}`);
  }
  return {
    smsSent: true,
    otpDelivered: true,
    provider: 'ntfy',
    to: e164Phone,
    ntfyUrl,
    ntfyTopic: cleanTopic,
    includeDevOtp: false
  };
}

async function tryFast2Sms(e164Phone, normPhone, otpCode, cfg) {
  if (!cfg.fast2smsApiKey) return null;

  const local10 = String(normPhone || '').slice(-10);
  const res = await fetch('https://www.fast2sms.com/dev/bulkV2', {
    method: 'POST',
    headers: {
      authorization: cfg.fast2smsApiKey,
      'Content-Type': 'application/json'
    },
    body: JSON.stringify({
      route: (process.env.FAST2SMS_ROUTE || 'otp').trim(),
      variables_values: otpCode,
      flash: 0,
      numbers: local10
    })
  });
  const payload = await res.json().catch(() => ({}));
  if (!res.ok || payload.return === false) {
    throw new Error(`Fast2SMS error: ${payload.message || res.statusText}`);
  }
  return { smsSent: true, otpDelivered: true, provider: 'fast2sms', to: e164Phone, includeDevOtp: false };
}

async function tryMsg91(e164Phone, otpCode) {
  const msg91Key = (process.env.MSG91_AUTH_KEY || '').trim();
  const msg91Template = (process.env.MSG91_TEMPLATE_ID || '').trim();
  if (!msg91Key || !msg91Template) return null;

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
  return { smsSent: true, otpDelivered: true, provider: 'msg91', to: e164Phone, includeDevOtp: false };
}

async function tryTelegram(e164Phone, otpCode, messageText, cfg) {
  if (!cfg.telegramBotToken || !cfg.telegramChatId) return null;

  const res = await fetch(`https://api.telegram.org/bot${cfg.telegramBotToken}/sendMessage`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      chat_id: cfg.telegramChatId,
      text: `📱 Mobile: ${e164Phone}\n🔐 ${messageText}`
    })
  });
  const payload = await res.json().catch(() => ({}));
  if (!res.ok || !payload.ok) {
    throw new Error(`Telegram OTP error: ${payload.description || res.statusText}`);
  }
  return { smsSent: true, otpDelivered: true, provider: 'telegram', to: e164Phone, includeDevOtp: false };
}

async function tryTextbelt(e164Phone, messageText, cfg, useFreeKey = false) {
  const key = cfg.textbeltKey || (useFreeKey ? 'textbelt' : '');
  if (!key) return null;

  const res = await fetch('https://textbelt.com/text', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      phone: e164Phone,
      message: messageText,
      key
    })
  });
  const payload = await res.json().catch(() => ({}));
  if (!res.ok || !payload.success) {
    throw new Error(`Textbelt SMS error: ${payload.error || res.statusText}`);
  }
  return {
    smsSent: true,
    otpDelivered: true,
    provider: key === 'textbelt' ? 'textbelt-free' : 'textbelt',
    to: e164Phone,
    quotaRemaining: payload.quotaRemaining,
    includeDevOtp: false
  };
}

async function tryWebhook(e164Phone, normPhone, otpCode, messageText) {
  const webhookUrl = (process.env.SMS_WEBHOOK_URL || '').trim();
  if (!webhookUrl) return null;

  const headers = { 'Content-Type': 'application/json' };
  if (process.env.SMS_WEBHOOK_AUTH) {
    headers.Authorization = process.env.SMS_WEBHOOK_AUTH.trim();
  }
  const res = await fetch(webhookUrl, {
    method: 'POST',
    headers,
    body: JSON.stringify({ phone: e164Phone, normPhone, otp: otpCode, message: messageText })
  });
  if (!res.ok) {
    throw new Error(`SMS Webhook error: ${res.status} ${res.statusText}`);
  }
  return { smsSent: true, otpDelivered: true, provider: 'webhook', to: e164Phone, includeDevOtp: false };
}

async function tryTwilio(e164Phone, messageText) {
  const twilioSid = (process.env.TWILIO_ACCOUNT_SID || '').trim();
  const twilioAuth = (process.env.TWILIO_AUTH_TOKEN || '').trim();
  const messagingServiceSid = (process.env.TWILIO_MESSAGING_SERVICE_SID || '').trim();
  const twilioFrom = (
    process.env.TWILIO_FROM_NUMBER ||
    process.env.TWILIO_PHONE_NUMBER ||
    process.env.TWILIO_NUMBER ||
    ''
  ).trim();

  if (!twilioSid || !twilioAuth || (!twilioFrom && !messagingServiceSid)) {
    return null;
  }

  const params = { To: e164Phone, Body: messageText };
  if (messagingServiceSid) {
    params.MessagingServiceSid = messagingServiceSid;
  } else {
    params.From = twilioFrom;
  }

  const res = await fetch(`https://api.twilio.com/2010-04-01/Accounts/${twilioSid}/Messages.json`, {
    method: 'POST',
    headers: {
      Authorization: `Basic ${Buffer.from(`${twilioSid}:${twilioAuth}`).toString('base64')}`,
      'Content-Type': 'application/x-www-form-urlencoded'
    },
    body: new URLSearchParams(params)
  });
  const payload = await res.json().catch(() => ({}));
  if (!res.ok) {
    throw new Error(`Twilio SMS error (${payload.code || res.status}): ${payload.message || res.statusText}`);
  }
  return { smsSent: true, otpDelivered: true, provider: 'twilio', to: e164Phone, includeDevOtp: false };
}

async function tryResendEmail(email, otpCode, messageText) {
  const resendKey = (process.env.RESEND_API_KEY || '').trim();
  const cleanEmail = String(email || '').trim();
  if (!resendKey || !cleanEmail || !cleanEmail.includes('@') || cleanEmail.endsWith('@phone.pawgame.com')) {
    return null;
  }

  const fromEmail = (process.env.EMAIL_FROM || '365 SLOTS <onboarding@resend.dev>').trim();
  const res = await fetch('https://api.resend.com/emails', {
    method: 'POST',
    headers: {
      Authorization: `Bearer ${resendKey}`,
      'Content-Type': 'application/json'
    },
    body: JSON.stringify({
      from: fromEmail,
      to: [cleanEmail],
      subject: `Your 365 SLOTS OTP Code: ${otpCode}`,
      text: messageText
    })
  });
  const payload = await res.json().catch(() => ({}));
  if (!res.ok) {
    throw new Error(`Email OTP error: ${payload.message || res.statusText}`);
  }
  return { smsSent: true, otpDelivered: true, provider: 'email', to: cleanEmail, includeDevOtp: false };
}

async function dispatchSmsOtp(rawPhone, normPhone, otpCode, options = {}) {
  const e164Phone = formatE164(rawPhone, normPhone);
  const messageText = `Your 365 SLOTS verification OTP is ${otpCode}. Valid for 5 minutes. Do not share this code.`;
  const cfg = mergeGatewayConfig(options.gatewayConfig);
  const preferred = cfg.activeProvider;

  if (preferred === 'instant-otp') {
    return {
      smsSent: false,
      otpDelivered: true,
      provider: 'instant-otp',
      to: e164Phone,
      includeDevOtp: true,
      fallbackUsed: false,
      fallbackReason: null
    };
  }

  const providerMap = {
    textbee: () => tryTextBee(e164Phone, messageText, cfg),
    httpsms: () => tryHttpSms(e164Phone, messageText, cfg),
    ntfy: () => tryNtfyPush(e164Phone, normPhone, otpCode, messageText, cfg, preferred === 'ntfy'),
    'textbelt-free': () => tryTextbelt(e164Phone, messageText, cfg, true),
    textbelt: () => tryTextbelt(e164Phone, messageText, cfg, false),
    telegram: () => tryTelegram(e164Phone, otpCode, messageText, cfg),
    fast2sms: () => tryFast2Sms(e164Phone, normPhone, otpCode, cfg),
    msg91: () => tryMsg91(e164Phone, otpCode),
    webhook: () => tryWebhook(e164Phone, normPhone, otpCode, messageText),
    twilio: () => tryTwilio(e164Phone, messageText),
    email: () => tryResendEmail(options.email, otpCode, messageText)
  };

  const defaultOrder = [
    'textbee',
    'httpsms',
    'fast2sms',
    'msg91',
    'telegram',
    'ntfy',
    'textbelt',
    'webhook',
    'twilio',
    'email'
  ];

  const order =
    preferred && preferred !== 'auto' && providerMap[preferred]
      ? [preferred, ...defaultOrder.filter((p) => p !== preferred)]
      : defaultOrder;

  const errors = [];
  for (const name of order) {
    try {
      const result = await providerMap[name]();
      if (result) {
        return {
          ...result,
          fallbackUsed: errors.length > 0,
          fallbackReason: errors.length > 0 ? errors[0].message : null
        };
      }
    } catch (err) {
      errors.push({ provider: name, message: err.message });
      console.warn(`[Pawgame OTP Failover] ${name} failed for ${e164Phone}: ${err.message}`);
    }
  }

  if (process.env.OTP_STRICT_SMS === 'true' && errors.length > 0) {
    throw new Error(errors[0].message);
  }

  console.log(`[Pawgame Instant OTP] Mobile ${e164Phone} -> Code: ${otpCode}`);
  return {
    smsSent: false,
    otpDelivered: true,
    provider: 'instant-otp',
    to: e164Phone,
    includeDevOtp: true,
    fallbackUsed: errors.length > 0,
    fallbackReason: errors.length > 0 ? errors[0].message : null
  };
}

function getConfiguredSmsProvider(dbGateway = {}) {
  const cfg = mergeGatewayConfig(dbGateway);
  if (cfg.activeProvider && cfg.activeProvider !== 'auto') {
    return cfg.activeProvider;
  }
  if (cfg.textbeeApiKey) return 'textbee';
  if (cfg.httpsmsApiKey && cfg.httpsmsFrom) return 'httpsms';
  if (cfg.fast2smsApiKey) return 'fast2sms';
  if ((process.env.MSG91_AUTH_KEY || '').trim() && (process.env.MSG91_TEMPLATE_ID || '').trim()) return 'msg91';
  if (cfg.telegramBotToken && cfg.telegramChatId) return 'telegram';
  if (cfg.ntfyTopic) return 'ntfy';
  if (cfg.textbeltKey) return 'textbelt';
  if ((process.env.SMS_WEBHOOK_URL || '').trim()) return 'webhook';

  const sid = (process.env.TWILIO_ACCOUNT_SID || '').trim();
  const auth = (process.env.TWILIO_AUTH_TOKEN || '').trim();
  const from = (
    process.env.TWILIO_MESSAGING_SERVICE_SID ||
    process.env.TWILIO_FROM_NUMBER ||
    process.env.TWILIO_PHONE_NUMBER ||
    process.env.TWILIO_NUMBER ||
    ''
  ).trim();
  if (sid && auth && from) {
    return 'twilio';
  }
  if ((process.env.RESEND_API_KEY || '').trim()) return 'email';
  return 'instant-otp';
}

module.exports = {
  formatE164,
  dispatchSmsOtp,
  getConfiguredSmsProvider,
  setRuntimeOtpGateway,
  getRuntimeOtpGateway
};
