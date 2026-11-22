# 🐾 PAWGAME — Next-Gen 3D Cyber Gaming Arena

An immersive online gaming platform featuring real-time 3D perspective graphics, cybernetic aesthetics, game catalogs, live leaderboards, and instant demo credentials for rapid development & testing.

---

## ⚡ Tech Stack

* **Frontend**:
  * **Framework**: Next.js 16 (App Router) & React 19
  * **Styling**: Tailwind CSS v4 with dark cybernetic HUD theme
  * **3D Graphics Engine**: Custom hardware-accelerated 3D canvas perspective projector rendering real-time rotating polyhedra, orbiting cyber satellites, depth-reactive particle starfield, and an interactive horizon grid.
  * **Interactive FX**: 3D perspective mouse tilt with dynamic holographic specular sheen (`Card3D`).
* **Backend**:
  * **Runtime & Framework**: Node.js & Express 5
  * **Security & Utility**: CORS, dotenv, mock JWT authentication
* **State & Authentication**:
  * Client & server synchronization with instant 1-click dummy credentials and offline fallback.

---

## 🎮 Pre-configured Demo Accounts (Dummy Credentials)

You can sign in immediately using these pre-configured dummy accounts (or click any demo card in the UI to autofill):

| Mascot | Gamer Tag | Email | Password | Rank / Level |
| :--- | :--- | :--- | :--- | :--- |
| 🐱 | **CyberPaw99** | `gamer@pawgame.com` | `PawPass123!` | Grandmaster Feline (Lv. 42) |
| 🐺 | **NeonWolf** | `wolf@pawgame.com` | `WolfPass123!` | Elite Striker (Lv. 28) |
| 🦊 | **MechaFox** | `fox@pawgame.com` | `FoxPass123!` | Cyber Scout (Lv. 19) |

> **Note**: Any custom email and password (minimum 6 characters) will also authenticate seamlessly in test mode, or you can register a new profile with the **"🎲 Autofill Random Profile"** button on the Sign-Up page.

---

## 🚀 Getting Started

### 1. Run the Backend API Server
```bash
cd backend
npm run dev
# Server will start on http://localhost:5000
```

### 2. Run the Next.js Frontend
```bash
cd frontend
npm run dev
# Client will be available on http://localhost:3000
```

---

## 📁 Project Architecture

```
Pawgame/
├── .gitignore              # Ignores .sf, node_modules, build artifacts & secrets
├── backend/
│   ├── .env.example        # Environment variable template (PORT=5000)
│   ├── index.js            # Express 5 server with Auth & Games APIs
│   └── package.json        # Configured with start & dev scripts
├── frontend/
│   ├── app/
│   │   ├── layout.js       # App root layout with AuthProvider & cyber styling
│   │   ├── page.js         # Cyber Arena Home Page with 3D canvas & game launcher
│   │   ├── login/
│   │   │   └── page.js     # 3D Login Page with 1-click dummy credentials
│   │   └── signup/
│   │       └── page.js     # 3D Sign-Up Page with Mascot picker & profile randomizer
│   ├── components/
│   │   ├── CyberScene3D.js # Real-time 3D Canvas perspective graphics engine
│   │   ├── Card3D.js       # 3D perspective mouse tilt card with glare sheen
│   │   ├── Navbar.js       # Cyber HUD navigation bar with gamer profile stats
│   │   └── Icons.js        # High-performance lightweight SVG gaming icons
│   └── context/
│       └── AuthContext.js  # Global session store with localStorage & API integration
└── README.md
```
