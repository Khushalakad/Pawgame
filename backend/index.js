const express = require('express');
const cors = require('cors');
require('dotenv').config();

const app = express();
const PORT = process.env.PORT || 5000;

// Middleware
app.use(cors({
  origin: '*', // Allow all origins for dev flexibility
  methods: ['GET', 'POST', 'PUT', 'DELETE'],
  allowedHeaders: ['Content-Type', 'Authorization']
}));
app.use(express.json());

// In-memory demo credentials and user store
const DEMO_USERS = [
  {
    id: 'user_paw_01',
    gamerTag: 'CyberPaw99',
    email: 'gamer@pawgame.com',
    password: 'PawPass123!',
    avatar: '🐱',
    level: 42,
    xp: 8450,
    rank: 'Grandmaster Feline',
    role: 'Gamer'
  },
  {
    id: 'user_paw_02',
    gamerTag: 'NeonWolf',
    email: 'wolf@pawgame.com',
    password: 'WolfPass123!',
    avatar: '🐺',
    level: 28,
    xp: 5200,
    rank: 'Elite Striker',
    role: 'Gamer'
  }
];

// In-memory games catalog
const GAMES_CATALOG = [
  {
    id: 'cyber-paw-runner',
    title: 'Cyber Paw: Neon Velocity',
    genre: 'Cyberpunk Endless Runner',
    rating: 4.9,
    players: '14.2k Active',
    badge: 'Trending #1',
    bannerGradient: 'from-fuchsia-600 to-indigo-700',
    accentColor: '#ec4899',
    description: 'Dash across holographic skyscrapers as an augmented feline. Dodge laser barriers and collect cyber-catnip.'
  },
  {
    id: 'neon-paw-arena',
    title: 'Mecha Feline Tactics',
    genre: 'Turn-Based Mech Arena',
    rating: 4.8,
    players: '9.8k Active',
    badge: 'Popular',
    bannerGradient: 'from-cyan-600 to-blue-700',
    accentColor: '#06b6d4',
    description: 'Assemble your cybernetic paw squad, configure plasma claws, and dominate tactical grid warfare.'
  },
  {
    id: 'quantum-paws',
    title: 'Quantum Paws: Dimension Rift',
    genre: '3D Action Puzzle',
    rating: 4.7,
    players: '6.4k Active',
    badge: 'New Release',
    bannerGradient: 'from-emerald-600 to-teal-800',
    accentColor: '#10b981',
    description: 'Manipulate gravity and jump through spacetime portals with your feline time-manipulator device.'
  },
  {
    id: 'solar-prowler',
    title: 'Solar Prowler Galaxy',
    genre: 'Space Shooter Simulator',
    rating: 4.9,
    players: '11.5k Active',
    badge: 'Featured',
    bannerGradient: 'from-amber-500 to-rose-700',
    accentColor: '#f59e0b',
    description: 'Pilot sleek star-interceptors across asteroid belts defending the planetary cat colonies.'
  }
];

// Routes
// 1. Health Check
app.get('/api/health', (req, res) => {
  res.json({
    status: 'healthy',
    timestamp: new Date().toISOString(),
    service: 'Pawgame Backend Service'
  });
});

// 2. Dummy credentials listing (for quick frontend autofill)
app.get('/api/auth/dummy-credentials', (req, res) => {
  res.json({
    success: true,
    message: 'Pre-configured dummy credentials for demonstration',
    credentials: DEMO_USERS.map(u => ({
      gamerTag: u.gamerTag,
      email: u.email,
      password: u.password,
      rank: u.rank,
      level: u.level,
      avatar: u.avatar
    }))
  });
});

// 3. Login Endpoint with Dummy Verification
app.post('/api/auth/login', (req, res) => {
  const { email, password } = req.body;

  if (!email || !password) {
    return res.status(400).json({
      success: false,
      message: 'Email and password are required.'
    });
  }

  // Check against demo accounts
  const existingUser = DEMO_USERS.find(
    u => u.email.toLowerCase() === email.toLowerCase() && u.password === password
  );

  if (existingUser) {
    return res.json({
      success: true,
      message: 'Logged in successfully with demo account!',
      token: `paw_jwt_token_${existingUser.id}_${Date.now()}`,
      user: {
        id: existingUser.id,
        gamerTag: existingUser.gamerTag,
        email: existingUser.email,
        avatar: existingUser.avatar,
        level: existingUser.level,
        xp: existingUser.xp,
        rank: existingUser.rank
      }
    });
  }

  // Also support any dummy input with minimum length
  if (password.length >= 6) {
    const fallbackUser = {
      id: `user_${Date.now()}`,
      gamerTag: email.split('@')[0] || 'PawGamer',
      email: email,
      avatar: '🐾',
      level: 1,
      xp: 100,
      rank: 'Novice Prowler'
    };

    return res.json({
      success: true,
      message: 'Logged in successfully with test credentials!',
      token: `paw_jwt_token_${fallbackUser.id}`,
      user: fallbackUser
    });
  }

  return res.status(401).json({
    success: false,
    message: 'Invalid credentials. Use demo credentials or password with at least 6 characters.'
  });
});

// 4. Sign-Up Endpoint with Dummy Registration
app.post('/api/auth/signup', (req, res) => {
  const { gamerTag, email, password, avatar } = req.body;

  if (!gamerTag || !email || !password) {
    return res.status(400).json({
      success: false,
      message: 'Gamer Tag, email, and password are required.'
    });
  }

  if (password.length < 6) {
    return res.status(400).json({
      success: false,
      message: 'Password must be at least 6 characters.'
    });
  }

  const newUser = {
    id: `user_${Date.now()}`,
    gamerTag: gamerTag.trim(),
    email: email.trim().toLowerCase(),
    avatar: avatar || '🐾',
    level: 1,
    xp: 50,
    rank: 'Initiate Prowler'
  };

  DEMO_USERS.push({
    ...newUser,
    password: password
  });

  return res.status(201).json({
    success: true,
    message: 'Account created successfully! Welcome to the Pawgame arena.',
    token: `paw_jwt_token_${newUser.id}`,
    user: newUser
  });
});

// 5. Games catalog endpoint
app.get('/api/games', (req, res) => {
  res.json({
    success: true,
    games: GAMES_CATALOG
  });
});

// Start server
app.listen(PORT, () => {
  console.log(`[Pawgame API] Server is live and running on http://localhost:${PORT}`);
});
