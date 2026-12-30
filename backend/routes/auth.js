const express = require('express');
const crypto = require('crypto');
const bcrypt = require('bcryptjs');
const mongoose = require('mongoose');
const User = require('../models/User');
const OtpCode = require('../models/OtpCode');
const LedgerTransaction = require('../models/LedgerTransaction');
const PlatformState = require('../models/PlatformState');
const { signToken, protect } = require('../middleware/auth');
const { calculateAge, normalizePhone } = require('../utils/slotEngine');
const { dispatchSmsOtp, getConfiguredSmsProvider, getRuntimeOtpGateway } = require('../utils/smsService');

const router = express.Router();

// In-memory fallback stores when backend runs without an active MongoDB daemon
const memoryOtpStore = new Map();
const memoryPhoneUsers = new Map([
  ['9876543210', { id: 'seed_1', gamerTag: 'CyberPaw99', phone: '9876543210', email: 'gamer@pawgame.com', avatar: '🐱', level: 42, rank: 'Grandmaster Feline', role: 'Gamer', status: 'Active', dob: '2000-01-15', country: 'United Kingdom', kycStatus: 'Verified', points: 245500 }],
  ['9876543211', { id: 'seed_2', gamerTag: 'NeonWolf', phone: '9876543211', email: 'wolf@pawgame.com', avatar: '🐺', level: 28, rank: 'Elite Striker', role: 'Gamer', status: 'Active', dob: '1998-05-22', country: 'Germany', kycStatus: 'Verified', points: 84200 }],
  ['9876543212', { id: 'seed_3', gamerTag: 'MechaFox', phone: '9876543212', email: 'fox@pawgame.com', avatar: '🦊', level: 19, rank: 'Cyber Scout', role: 'Gamer', status: 'Active', dob: '2002-09-10', country: 'Canada', kycStatus: 'Verified', points: 41800 }],
  ['9999999999', { id: 'seed_admin', gamerTag: 'AdminBoss', phone: '9999999999', email: 'admin@pawgame.com', avatar: '👑', level: 99, rank: 'Platform Owner', role: 'Admin', status: 'Active', dob: '1990-01-01', country: 'International', kycStatus: 'Verified', points: 0 }]
]);

const isDbConnected = () => mongoose.connection.readyState === 1;

function hashOtp(phone, purpose, otp) {
  return crypto
    .createHash('sha256')
    .update(`${phone}:${purpose}:${String(otp).trim()}`)
    .digest('hex');
}

async function saveOtpRecord(normPhone, purpose, otpCode) {
  const codeHash = hashOtp(normPhone, purpose, otpCode);
  const expiresAt = new Date(Date.now() + 5 * 60 * 1000);

  if (isDbConnected()) {
    await OtpCode.deleteMany({ phone: normPhone, purpose });
    await OtpCode.create({ phone: normPhone, purpose, codeHash, attempts: 0, expiresAt });
    return;
  }

  memoryOtpStore.set(`${normPhone}:${purpose}`, {
    codeHash,
    attempts: 0,
    expiresAtMs: expiresAt.getTime()
  });
}

async function hasPendingOtp(normPhone, purpose) {
  if (isDbConnected()) {
    return Boolean(await OtpCode.exists({ phone: normPhone, purpose }));
  }
  const rec = memoryOtpStore.get(`${normPhone}:${purpose}`);
  return Boolean(rec && rec.expiresAtMs >= Date.now());
}

async function verifyStoredOtp(normPhone, purpose, otpInput) {
  const cleanOtp = String(otpInput || '').trim();
  if (!/^\d{6}$/.test(cleanOtp)) {
    return { ok: false, status: 400, message: 'Please enter the 6-digit OTP code.' };
  }

  const candidateBuf = Buffer.from(hashOtp(normPhone, purpose, cleanOtp), 'hex');

  if (isDbConnected()) {
    const record = await OtpCode.findOne({ phone: normPhone, purpose }).sort({ createdAt: -1 });
    if (!record || record.expiresAt < new Date()) {
      return { ok: false, status: 400, message: 'OTP expired or not found. Please request a new code.' };
    }
    if (record.attempts >= 5) {
      await OtpCode.deleteMany({ phone: normPhone, purpose });
      return { ok: false, status: 429, message: 'Too many failed attempts. Please request a new OTP.' };
    }

    const expectedBuf = Buffer.from(record.codeHash, 'hex');
    const matches = expectedBuf.length === candidateBuf.length && crypto.timingSafeEqual(expectedBuf, candidateBuf);
    if (!matches) {
      record.attempts += 1;
      await record.save();
      return { ok: false, status: 401, message: 'Incorrect OTP code. Please try again.' };
    }

    await OtpCode.deleteMany({ phone: normPhone, purpose });
    return { ok: true };
  }

  const key = `${normPhone}:${purpose}`;
  const record = memoryOtpStore.get(key);
  if (!record || record.expiresAtMs < Date.now()) {
    return { ok: false, status: 400, message: 'OTP expired or not found. Please request a new code.' };
  }
  if (record.attempts >= 5) {
    memoryOtpStore.delete(key);
    return { ok: false, status: 429, message: 'Too many failed attempts. Please request a new OTP.' };
  }

  const expectedBuf = Buffer.from(record.codeHash, 'hex');
  const matches = expectedBuf.length === candidateBuf.length && crypto.timingSafeEqual(expectedBuf, candidateBuf);
  if (!matches) {
    record.attempts += 1;
    return { ok: false, status: 401, message: 'Incorrect OTP code. Please try again.' };
  }

  memoryOtpStore.delete(key);
  return { ok: true };
}

async function loadGatewayConfig() {
  if (isDbConnected()) {
    try {
      const platform = await PlatformState.findOne({ key: 'global' }).lean();
      if (platform?.otpGateway) return platform.otpGateway;
    } catch {}
  }
  return getRuntimeOtpGateway();
}

// GET /api/auth/otp/status
router.get('/otp/status', async (req, res) => {
  const gatewayConfig = await loadGatewayConfig();
  const provider = getConfiguredSmsProvider(gatewayConfig);
  return res.json({
    success: true,
    provider,
    smsConfigured: provider !== 'instant-otp',
    databaseConnected: isDbConnected()
  });
});

// POST /api/auth/otp/send
router.post('/otp/send', async (req, res) => {
  try {
    const rawPhone = String(req.body.phone || '').trim();
    const purpose = req.body.purpose === 'signup' ? 'signup' : 'login';
    const normPhone = normalizePhone(rawPhone);

    if (!normPhone || normPhone.length < 7) {
      return res.status(400).json({ success: false, message: 'Please enter a valid phone number (at least 7 digits).' });
    }

    const existingUser = isDbConnected()
      ? await User.findOne({ $or: [{ phone: normPhone }, { phone: rawPhone }] })
      : memoryPhoneUsers.get(normPhone) || null;

    if (purpose === 'login') {
      if (!existingUser) {
        return res.status(404).json({
          success: false,
          code: 'USER_NOT_FOUND',
          message: 'No account found for this phone number. Use New Sign-Up to register first.'
        });
      }
      if (existingUser.status === 'Blocked') {
        return res.status(403).json({ success: false, message: 'This account has been blocked by Admin.' });
      }
    } else if (existingUser) {
      return res.status(409).json({ success: false, message: 'An account with this phone number already exists.' });
    }

    const otpCode = String(crypto.randomInt(100000, 1000000));
    await saveOtpRecord(normPhone, purpose, otpCode);

    const gatewayConfig = await loadGatewayConfig();
    const delivery = await dispatchSmsOtp(rawPhone, normPhone, otpCode, {
      email: existingUser?.email || req.body.email,
      gatewayConfig
    });
    return res.json({
      success: true,
      smsSent: delivery.smsSent,
      otpDelivered: Boolean(delivery.otpDelivered || delivery.smsSent),
      provider: delivery.provider,
      fallbackUsed: Boolean(delivery.fallbackUsed),
      to: delivery.to,
      ...(delivery.ntfyUrl ? { ntfyUrl: delivery.ntfyUrl, ntfyTopic: delivery.ntfyTopic } : {}),
      message: delivery.provider === 'ntfy'
        ? `OTP pushed to ntfy mobile app (topic: ${delivery.ntfyTopic})!`
        : delivery.smsSent
        ? `OTP sent to ${delivery.to} via ${delivery.provider}!`
        : `6-digit Instant OTP generated for ${delivery.to} (tap Fill Code to verify).`,
      expiresInSeconds: 300,
      ...(delivery.includeDevOtp ? { devOtp: otpCode } : {})
    });
  } catch (err) {
    return res.status(500).json({ success: false, message: err.message });
  }
});

// POST /api/auth/otp/verify-login
router.post('/otp/verify-login', async (req, res) => {
  try {
    const rawPhone = String(req.body.phone || '').trim();
    const normPhone = normalizePhone(rawPhone);
    if (!normPhone || normPhone.length < 7) {
      return res.status(400).json({ success: false, message: 'Valid phone number is required.' });
    }

    const verification = await verifyStoredOtp(normPhone, 'login', req.body.otp);
    if (!verification.ok) {
      return res.status(verification.status).json({ success: false, message: verification.message });
    }

    if (!isDbConnected()) {
      const memUser = memoryPhoneUsers.get(normPhone);
      if (!memUser) {
        return res.status(404).json({ success: false, message: 'Account not found for this phone number.' });
      }
      const token = signToken({ _id: memUser.id, email: memUser.email, role: memUser.role });
      return res.json({
        success: true,
        message: `OTP verified! Welcome back, ${memUser.gamerTag}!`,
        token,
        user: memUser
      });
    }

    const user = await User.findOne({ $or: [{ phone: normPhone }, { phone: rawPhone }] });
    if (!user) {
      return res.status(404).json({ success: false, message: 'Account not found for this phone number.' });
    }
    if (user.status === 'Blocked') {
      return res.status(403).json({ success: false, message: 'This account has been blocked by Admin.' });
    }

    user.lastActive = 'Online Now';
    await user.save();

    const token = signToken(user);
    return res.json({
      success: true,
      message: `OTP verified! Welcome back, ${user.gamerTag}!`,
      token,
      user: user.toSafeObject()
    });
  } catch (err) {
    return res.status(500).json({ success: false, message: err.message });
  }
});

// GET /api/auth/dummy-credentials
router.get('/dummy-credentials', async (req, res) => {
  try {
    const users = await User.find({ role: 'Gamer' }).limit(3).sort({ level: -1 });
    const passwordMap = {
      'gamer@pawgame.com': 'PawPass123!',
      'wolf@pawgame.com': 'WolfPass123!',
      'fox@pawgame.com': 'FoxPass123!'
    };
    res.json({
      success: true,
      credentials: users.map((u) => ({
        gamerTag: u.gamerTag,
        phone: u.phone || '9876543210',
        email: u.email,
        password: passwordMap[u.email] || 'PawPass123!',
        rank: u.rank,
        level: u.level,
        avatar: u.avatar
      }))
    });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
});

// POST /api/auth/login (Supports Phone Number or Email login)
router.post('/login', async (req, res) => {
  try {
    const { identifier, phone, email, password } = req.body;
    const rawId = (identifier || phone || email || '').trim();
    if (!rawId || !password) {
      return res.status(400).json({ success: false, message: 'Phone number (or email) and password are required.' });
    }

    const isEmail = rawId.includes('@');
    const normPhone = !isEmail ? normalizePhone(rawId) : '';
    const query = isEmail
      ? { email: rawId.toLowerCase() }
      : { $or: [{ phone: normPhone }, { phone: rawId }] };

    const existingUser = await User.findOne(query);
    if (!existingUser) {
      return res.status(401).json({ success: false, message: 'Invalid phone number / credentials.' });
    }

    if (existingUser.status === 'Blocked') {
      return res.status(403).json({ success: false, message: 'This account has been blocked by Admin.' });
    }

    const isMatch = await bcrypt.compare(password, existingUser.passwordHash);
    if (!isMatch) {
      return res.status(401).json({ success: false, message: 'Invalid phone number or password.' });
    }

    existingUser.lastActive = 'Online Now';
    await existingUser.save();

    const token = signToken(existingUser);
    return res.json({
      success: true,
      message: `Welcome back, ${existingUser.gamerTag}!`,
      token,
      user: existingUser.toSafeObject()
    });
  } catch (err) {
    return res.status(500).json({ success: false, message: err.message });
  }
});

// POST /api/auth/signup (Phone Number primary + OTP Verification + 18+ Registration)
router.post('/signup', async (req, res) => {
  try {
    const {
      gamerTag,
      phone = '',
      email = '',
      password,
      otp = '',
      avatar = '🐱',
      dob = '2000-01-01',
      country = 'International'
    } = req.body;

    const normPhone = normalizePhone(phone);
    if (!gamerTag || !password || (!normPhone && !email)) {
      return res.status(400).json({ success: false, message: 'Gamer Tag, phone number, and password are required.' });
    }

    if (normPhone && normPhone.length < 7) {
      return res.status(400).json({ success: false, message: 'Please enter a valid phone number (at least 7 digits).' });
    }

    if (password.length < 6) {
      return res.status(400).json({ success: false, message: 'Password must be at least 6 characters.' });
    }

    if (calculateAge(dob) < 18) {
      return res.status(400).json({
        success: false,
        message: 'Registration prohibited: Players must be at least 18 years old.'
      });
    }

    if (normPhone && (otp || (await hasPendingOtp(normPhone, 'signup')))) {
      const otpCheck = await verifyStoredOtp(normPhone, 'signup', otp);
      if (!otpCheck.ok) {
        return res.status(otpCheck.status).json({ success: false, message: otpCheck.message });
      }
    }

    const normalizedEmail = email
      ? email.trim().toLowerCase()
      : `${normPhone}@phone.pawgame.com`;

    if (!isDbConnected()) {
      if (normPhone && memoryPhoneUsers.has(normPhone)) {
        return res.status(409).json({ success: false, message: 'An account with this phone number already exists.' });
      }
      const id = `mem_${Date.now()}`;
      const memUser = {
        id,
        gamerTag: gamerTag.trim(),
        phone: normPhone,
        email: normalizedEmail,
        avatar,
        dob,
        country,
        role: 'Gamer',
        rank: 'Initiate Prowler',
        status: 'Active',
        kycStatus: 'Verified',
        points: 10000
      };
      if (normPhone) memoryPhoneUsers.set(normPhone, memUser);
      const token = signToken({ _id: id, email: normalizedEmail, role: 'Gamer' });
      return res.status(201).json({
        success: true,
        message: 'Account created and verified!',
        token,
        user: memUser
      });
    }

    if (normPhone) {
      const phoneExists = await User.findOne({ phone: normPhone });
      if (phoneExists) {
        return res.status(409).json({ success: false, message: 'An account with this phone number already exists.' });
      }
    }

    const emailExists = await User.findOne({ email: normalizedEmail });
    if (emailExists) {
      return res.status(409).json({ success: false, message: 'An account with this email already exists.' });
    }

    const passwordHash = await bcrypt.hash(password, 10);
    const startingPoints = 10000;

    const newUser = await User.create({
      gamerTag: gamerTag.trim(),
      phone: normPhone || undefined,
      email: normalizedEmail,
      passwordHash,
      avatar,
      dob,
      country,
      role: 'Gamer',
      rank: 'Initiate Prowler',
      kycStatus: 'Verified',
      points: startingPoints,
      initialDeposit: startingPoints,
      totalSpun: 0,
      lastActive: 'Online Now'
    });

    await LedgerTransaction.create({
      txId: `tx_${Date.now()}_welcome`,
      userId: newUser._id,
      playerName: newUser.gamerTag,
      type: 'DEPOSIT',
      amount: startingPoints,
      balanceAfter: startingPoints,
      ref: 'WELCOME_BONUS',
      timestamp: new Date().toLocaleTimeString()
    });

    const token = signToken(newUser);
    return res.status(201).json({
      success: true,
      message: 'Account created and verified!',
      token,
      user: newUser.toSafeObject()
    });
  } catch (err) {
    return res.status(500).json({ success: false, message: err.message });
  }
});

// GET /api/auth/me
router.get('/me', protect, async (req, res) => {
  return res.json({
    success: true,
    user: req.user.toSafeObject()
  });
});

// PUT /api/auth/kyc
router.put('/kyc', protect, async (req, res) => {
  try {
    const { dob, country } = req.body;
    if (calculateAge(dob) < 18) {
      return res.status(400).json({
        success: false,
        message: 'KYC verification failed: Players must be at least 18 years old.'
      });
    }

    req.user.dob = dob;
    if (country) req.user.country = country;
    req.user.kycStatus = 'Verified';
    req.user.verifiedAt = new Date().toISOString().split('T')[0];
    await req.user.save();

    return res.json({
      success: true,
      message: '18+ verification approved!',
      user: req.user.toSafeObject()
    });
  } catch (err) {
    return res.status(500).json({ success: false, message: err.message });
  }
});

module.exports = router;
