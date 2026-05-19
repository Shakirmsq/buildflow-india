# BuildFlow India — Construction QS & Cost Automation Toolkit

**Residential Construction Quantity Surveying & Cost Estimation · IS 1200 · CPWD DSR · Rajasthan BSR**

---

## 🚀 Live Demo (GitHub Pages)

After deploying, your app will be live at:
`https://<your-username>.github.io/<your-repo-name>/`

---

## ✅ What This Is

A 100% offline-first, spreadsheet-style construction productivity toolkit for:
- Residential Contractors
- Site Engineers & QS Engineers
- PMC Consultants
- Small Builders (India)

**Zero mandatory AI. Zero backend. Zero subscription. Free forever on GitHub Pages.**

---

## 📦 Modules Included

| Module | Description |
|---|---|
| Budgetary Estimate | Thumb-rule cost estimation (no drawings needed) |
| QTO Engine | IS 1200 compliant quantity takeoff — manual grid + Excel paste |
| Rate Analysis | CPWD DSR 2023 / Rajasthan BSR / Market rate calculator |
| BOQ Generator | Auto BOQ → Excel .xlsx + PDF export |
| RA Billing | Running Account bills with SD 5% + TDS 1% → PDF |
| Reconciliation | Material variance audit — theoretical vs actual GRN |
| IS/CPWD Reference | IS 1200 rules, mix design, steel weights, conversion tables |
| Settings | Master rates, project manager, optional AI auditor |

---

## 🛠 Deploy to GitHub Pages (3 steps)

### Step 1 — Create a new GitHub repository
1. Go to [github.com](https://github.com) → **New repository**
2. Name it: `buildflow-india` (or any name)
3. Set to **Public**
4. Click **Create repository**

### Step 2 — Upload all files
Option A — Via GitHub web interface:
1. Click **Add file → Upload files**
2. Upload entire folder structure:
   ```
   index.html
   css/shared.css
   js/db.js
   pages/budgetary.html
   pages/qto.html
   pages/rate-analysis.html
   pages/boq.html
   pages/billing.html
   pages/reconciliation.html
   pages/reference.html
   pages/settings.html
   ```

Option B — Via Git CLI:
```bash
git init
git add .
git commit -m "Initial BuildFlow India deployment"
git branch -M main
git remote add origin https://github.com/<your-username>/buildflow-india.git
git push -u origin main
```

### Step 3 — Enable GitHub Pages
1. Go to your repo → **Settings** → **Pages**
2. Under **Source**: select `main` branch, `/ (root)` folder
3. Click **Save**
4. Wait 1–2 minutes → your site is live at `https://<username>.github.io/buildflow-india/`

---

## 💾 Data Storage

All project data is stored in **browser IndexedDB** — no cloud, no server, no login required.

- Auto-saves every 60 seconds
- Manual JSON export backup button in Settings
- Import backup button to restore

**Important:** Clearing browser cache/data will erase saved projects. Export JSON backup regularly.

---

## 🚫 Liability Boundary

This system is for **quantity surveying and cost estimation only**.

| ✅ Allowed | 🚫 Blocked |
|---|---|
| Quantity Takeoff (QTO) | Structural design |
| BOQ generation | Rebar/stirrup design |
| Rate analysis | Load calculations |
| Material reconciliation | Structural approvals |
| RA billing | Safety certification |

---

## 🤖 AI Compliance Auditor (Optional)

The optional AI Compliance Auditor requires your own API key (OpenAI / Anthropic / Gemini).

- Your key is stored **locally in your browser only**
- Zero API cost to BuildFlow India
- For advisory/checklist use only
- **Cannot modify quantities, rates, or formulas**
- **Cannot approve structural elements**

Configure in: Settings → AI Compliance Auditor

---

## 📐 Standards Used

- **IS 1200** — Method of Measurement of Building and Civil Engineering Works (Parts 1–15)
- **CPWD DSR 2023** — Central Public Works Department Schedule of Rates
- **Rajasthan PWD BSR** — Basic Schedule of Rates
- **IS 456** — Plain and Reinforced Concrete Code of Practice (reference only)

---

## 🏗 Tech Stack

| Layer | Technology |
|---|---|
| Frontend | HTML5 + CSS3 + Vanilla JavaScript |
| Storage | Browser IndexedDB |
| PDF Export | jsPDF (CDN) |
| Excel Export | SheetJS / xlsx (CDN) |
| Charts | Chart.js (CDN) |
| Hosting | GitHub Pages (free) |
| AI (optional) | User's own API key |

**No build tools. No npm install. No server. Open index.html and it works.**

---

## 📄 License

For personal and professional use by construction engineers, QS professionals, and contractors in India.

---

*BuildFlow India · IS 1200 · CPWD DSR · Rajasthan BSR · v1.0 · 2026*
