# 🌌 Kubra Batool — Premium Personal Portfolio & Interactive Copilot

A bespoke, futuristic, and highly interactive personal portfolio website designed and developed for **Kubra Batool** — Aspiring Agentic AI Developer, Workflow Automation Specialist, Modern Web Developer, and Co-Founder of **Ledger**.

---

## 🌟 Key Features & Visual Experiences

1. **Fluid Custom Cursor with Particle Physics**:
   - Small glowing center dot with trailing fluid outer ring.
   - Dynamic morphing on hover: buttons glow cyan, project cards expand with `VIEW` / `EXPLORE` labels, magnetic feel.
   - Automatically disabled on mobile touch devices with zero clutter.
2. **Interactive Neural Particle Canvas**:
   - Lightweight, responsive HTML5 canvas particle network with subtle violet and cyan glowing nodes.
   - Ambient radial glow smoothly tracking the cursor without impacting 60fps performance.
3. **3D Tilt Cards with Dynamic Glare**:
   - Interactive 3D tilt responding to cursor angle and velocity.
   - Dynamic reflection glare highlight.
4. **Hero Section with Holographic AI Core**:
   - Dual CTAs ("Explore My Work" and "Let's Connect").
   - Verified certification badges: Saylani Mass IT Agentic AI Graduate, n8n/Make Automation, Modern Web Dev.
   - Live status indicator.
5. **Startup Spotlight — Ledger**:
   - Dedicated fintech SaaS presentation.
   - Interactive live dashboard preview with toggleable tabs (Cash Flow, Invoicing, Tax P&L Summary).
   - Problem statement, solution, target audience, and co-founder role details.
6. **Interactive Terminal CLI / Copilot Easter Egg**:
   - Accessible from the floating CLI pill or navbar button.
   - Try commands: `help`, `about`, `skills`, `ledger`, `projects`, `contact`, `clear`, `date`.
7. **Production-Ready Google Sheets Contact Form**:
   - Frontend validation and anti-spam honeypot.
   - Express backend with rate-limiting (max 5 requests / 15 min).
   - Dispatches submissions directly into Google Sheets via Google Apps Script Web App.
   - Local fallback storage and celebratory confetti animation!

---

## 📁 Project Architecture

```
kubra-portfolio/
├── client/                          # React + TypeScript + Vite + Tailwind CSS + Framer Motion
│   ├── index.html                   # Fonts (Space Grotesk, Plus Jakarta Sans), SEO & OpenGraph meta
│   ├── package.json
│   ├── tailwind.config.js
│   ├── vite.config.ts
│   └── src/
│       ├── components/
│       │   ├── CustomCursor.tsx     # Fluid desktop cursor with state morphing
│       │   ├── NeuralBackground.tsx # High-performance canvas particle network
│       │   ├── Navbar.tsx           # Floating glassmorphic navbar with ScrollSpy
│       │   ├── Hero.tsx             # Futuristic hero with animated holographic core
│       │   ├── About.tsx            # Journey narrative, verified badges & Digital ID
│       │   ├── Skills.tsx           # Categorized skills (no fake % bars!)
│       │   ├── Projects.tsx         # 3D tilt cards & filtering
│       │   ├── ProjectModal.tsx     # Deep-dive problem & solution modal
│       │   ├── LedgerShowcase.tsx   # SaaS product showcase with live tabs
│       │   ├── JourneyTimeline.tsx  # Interactive milestone timeline
│       │   ├── Capabilities.tsx     # Solutions Kubra can architect
│       │   ├── Contact.tsx          # Validated form with Google Sheets integration
│       │   ├── Footer.tsx           # Modern footer with quick links & back-to-top
│       │   ├── InteractiveTerminal.tsx # Simulated CLI Copilot
│       │   └── TiltCard.tsx         # Reusable 3D tilt physics wrapper
│       ├── data/
│       │   └── portfolioData.ts     # ⭐ Central editable file with all content & placeholders
│       └── types/
│           └── index.ts
└── server/                          # Node.js + Express backend
    ├── server.js                    # CORS, rate-limiting, and Google Sheets dispatcher
    ├── package.json
    ├── .env.example
    └── google-apps-script/
        └── Code.gs                  # Ready-to-paste script for Google Sheets
```

---

## ✏️ How to Customize Your Content & Replace Placeholders

All your personal details, project details, and social links are kept in a single configuration file:
👉 **`client/src/data/portfolioData.ts`**

Simply open `portfolioData.ts` in your code editor to update:
- `personalInfo.email`: Replace with your actual email.
- `personalInfo.avatarUrl`: Paste a link or place an image in `client/public/avatar.jpg` and set `/avatar.jpg`.
- `personalInfo.cvUrl`: Place your resume in `client/public/resume-kubra-batool.pdf`.
- `socialLinks`: Paste your exact GitHub and LinkedIn profile URLs.
- `ledgerStartup`: Update the website URL or description whenever you reach new milestones.
- `projects`: Update links, screenshots, and descriptions as you publish new projects.

---

## 📊 2-Minute Google Sheets Setup for Contact Submissions

1. Open [Google Sheets](https://sheets.new) and create a sheet.
2. In Row 1, add these headers: `Timestamp | Name | Email | Subject | Message | IP`.
3. In the Google Sheets menu, click **Extensions > Apps Script**.
4. Replace the default script with the contents of `server/google-apps-script/Code.gs`.
5. Click **Deploy > New deployment**:
   - Type: **Web app**
   - Execute as: **Me**
   - Who has access: **Anyone**
6. Copy the generated Web App URL.
7. Paste it in `server/.env`:
   ```env
   GOOGLE_SCRIPT_WEBHOOK_URL="https://script.google.com/macros/s/YOUR_SCRIPT_ID/exec"
   ```
8. All visitor submissions will instantly appear in your Google Sheet!

---

## 🚀 Running the Project

### 1. Run the Frontend (React + Vite)
```powershell
cd client
npm run dev
```
Open **`http://localhost:5173`** in your browser.

### 2. Run the Backend Server (Optional for Google Sheets proxy)
```powershell
cd server
npm start
```
Runs at **`http://localhost:5000`**.
