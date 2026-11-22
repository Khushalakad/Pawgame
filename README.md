# 🎰 SPIN ROYALE · Online Slot Game & Casino Arena

An implementation of the official **"Online Slot Game Product & Algorithm Logic"** specification (v1.0 · Nov 2026). Features a certified 3-reel slot game with mathematical precision, server-authoritative CSPRNG outcomes, published paytable, append-only financial ledger, and platform admin tools.

---

## 📐 Mathematical Specification Summary

* **Reels**: 3 reels, each with **32 stops** ($32 \times 32 \times 32 = 32,768$ total combinations).
* **Reel Strip Composition** (identical across all 3 reels):
  * `7`: 1 stop (3.125%)
  * `◆ Diamond`: 2 stops (6.250%)
  * `BAR`: 4 stops (12.500%)
  * `🔔 Bell`: 6 stops (18.750%)
  * `🍉 Melon`: 8 stops (25.000%)
  * `🍒 Cherry`: 11 stops (34.375%)
* **Published Paytable**:
  * `7 7 7` &rarr; **1,000×** (1 way, 1 in 32,768, RTP 3.05%)
  * `◆ ◆ ◆` &rarr; **150×** (8 ways, 1 in 4,096, RTP 3.66%)
  * `BAR BAR BAR` &rarr; **50×** (64 ways, 1 in 512, RTP 9.77%)
  * `🔔 🔔 🔔` &rarr; **23×** (216 ways, 1 in 151.7, RTP 15.16%)
  * `🍉 🍉 🍉` &rarr; **10×** (512 ways, 1 in 64.0, RTP 15.63%)
  * `🍒 🍒 🍒` &rarr; **6×** (1,331 ways, 1 in 24.6, RTP 24.37%)
  * `Any 2 🍒` &rarr; **1×** (7,623 ways, 1 in 4.3, RTP 23.26%)
* **Total Return to Player (RTP)**: **94.901%** ($\Sigma \text{ways} \times \text{pays} / 32,768 = 31,097 / 32,768$).
* **House Edge**: **5.10%** ($1 - \text{RTP}$).
* **Hit Rate**: **29.77%** (9,755 winning combinations out of 32,768 &approx; 1 in 3.36 spins).
* **Volatility ($\sigma$)**: **6.8365** per 1 coin bet.

---

## ⚡ Features Implemented (Per PDF Specification)

1. **3-Reel Machine UI (`SpinRoyaleGame.js`)**:
   * Center payline highlighting beam with neon guides.
   * Staggered reel deceleration with audio synthesis (Reel 1 &rarr; Reel 2 &rarr; Reel 3).
   * Fixed bet selector steps: `10, 20, 50, 100, 200, 500, 1000, 2000, 5000` coins + `MAX BET`.
   * Real-time metrics: `WIN: 1,00,000`, `BALANCE: 2,45,500`, `BET: 100`.
   * Status subtitle: `RTP 94.90% · RNG Certified (CSPRNG) · Spin ID #8F2A-91C`.
2. **Cryptographically Secure RNG (`lib/slotMath.js`)**:
   * Uses `crypto.getRandomValues` (CSPRNG) for unbiased, independent stops.
   * Server-authoritative logic: results are computed before animation commences.
3. **Wallet & Append-Only Financial Ledger (`WalletModal.js`)**:
   * Deposit simulation via payment gateway.
   * Payouts / win credits.
   * Withdrawals restricted to 18+ verified players.
   * Permanent audit ledger tracking `DEPOSIT`, `BET_DEBIT`, `WIN_CREDIT`, `WITHDRAW`.
4. **Auto-Spin (`AutoSpinModal.js`)**:
   * Configurable rounds (10, 25, 50, 100).
   * Stop-on-single-win limit and stop-on-loss limit.
5. **Social Lobbies (`RoomsModal.js`)**:
   * Real simulated sessions for **Pool A** and **Pool B** (Spec Section 5).
   * Demonstrates independent player sessions and natural mathematical variance.
6. **Responsible Gaming (`ResponsibleGamingModal.js`)**:
   * Daily deposit and loss limits.
   * Reality check session timers.
   * Cool-off breaks (1h, 24h, 7d) and account self-exclusion.
7. **18+ KYC Verification (`KYCModal.js`)**:
   * Age verification and document validation required for withdrawals.
8. **Platform Admin & Math QA Simulator (`AdminDashboardModal.js`)**:
   * Live GGR ($\Sigma \text{bets} - \Sigma \text{wins}$) and real-time RTP monitoring.
   * Bankroll Reserve formula calculation ($\text{Reserve} \ge (\text{max\_bet} \times 1000) + 3\sigma \times \text{max\_bet} \times \sqrt{\text{daily\_spins}} + \text{player balances}$).
   * In-browser Monte Carlo simulator running 1,000 / 10,000 / 100,000 spins verifying the 95% confidence band.

---

## 🚀 Running the Frontend

```bash
cd frontend
npm run dev
# Live on http://localhost:3000
```
