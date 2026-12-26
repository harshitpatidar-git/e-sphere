
# E-Sphere — Computer Science Learning & Competitive Exam Hub

## Introduction

**E-Sphere** is an independent, full-stack Computer Science e-learning web application built from scratch using **TypeScript, React, Tailwind CSS, Vite, and Express**—without relying on pre-built CMS platforms, heavy LMS plugins, external database-as-a-service wrappers, or third-party visual widget kits. Designed for **B.Tech CSE, BCA, MCA, NTA UGC NET Computer Science & Applications (Paper 1 & Paper 2 Code 87), and GATE CS** learners, E-Sphere eliminates hours of searching fragmented playlists by pairing every subject and chapter with **one hand-filtered best YouTube lecture**, **Short Notes**, **Long / Detailed Study Notes**, copyable Python & SQL snippets, interactive CS sandboxes, and an open student **PYQ Archive**.

---

## Features

* **10 Core CS Subjects (`CS-201` to `CS-402`)**: Covers Data Structures & Algorithms, Computer Organization & Digital Logic, Object-Oriented Programming & Python, Operating Systems, Database Management Systems & SQL, Computer Networks, Theory of Computation & Compiler Design, Software Engineering & Testing, System Design & Architecture, and Artificial Intelligence & Machine Learning across **B.Tech CSE**, **BCA**, and **MCA**.
* **Per-Topic Study Workspace**: Includes 1 curated YouTube lecture (direct link + optional inline embed + chapter timestamps), **Short Notes & Code**, **Long / Detailed Notes**, **Exam Notes & Viva Flashcards**, Markdown `.md` export, and print-ready study sheets.
* **6 Custom-Built Interactive CS Sandboxes**: Big-O Growth Explorer, Comparison Sort Stepper, CPU Scheduling Gantt Simulator, Database Normalization Stepper (UNF–BCNF + SQL DDL), TCP 3-Way Handshake State Machine, and OOP Dynamic Dispatch Explorer.
* **UGC NET & GATE CS Exam Hubs**: Covers all 10 units of UGC NET Paper 1—including a complete visual **Unit VI: Logical Reasoning** suite (165+ MCQs, Venn diagram SVGs, Classical Square of Opposition, Indian Logic Pramāṇas & Hetvābhāsas)—all 10 units of UGC NET Paper 2 (Code 87), and all GATE CS sections with curated videos, dual-depth notes, self-check MCQs, and Markdown packs.
* **Community PYQ Archive**: Open upload & download hub for previous year question papers (`.pdf`, `.md`, `.txt`) filterable by exam, paper, **year**, and **month**.
* **White-Label Plans & Monetization View**: Ready-to-launch pricing tiers (Free Starter, Pro Pass, Crash Pack, Placement Kit, Live Cohort, and College/Coaching B2B License) powered strictly by public `VITE_*` checkout links—zero secret keys or fake payment flows.
* **Curator Studio**: Protected by server-verified Bearer token authentication (`CURATOR_PASSCODE` environment variable or one-time first-run passcode setup) with live persistence across page reloads.

---

## Building Without Shortcuts & Difficulties Faced

Building E-Sphere without pre-packaged templates or external cloud databases gave full control over performance and features, while introducing four main engineering challenges:

1. **Multi-Tier Syllabus Alignment Across Degrees & Exams**
* **Difficulty**: Core subjects like Operating Systems, DBMS, and Algorithms overlap across B.Tech CSE, BCA, MCA, UGC NET, and GATE CS, yet each track requires different depth, unit groupings, and exam focus.
* **Resolution**: Structured a normalized TypeScript schema that maps shared core subjects to degree filters while keeping UGC NET (Paper 1 & Paper 2 Code 87) and GATE CS syllabi, MCQs, and revision notes cleanly separated.


2. **Interactive CS Sandboxes Without Heavy Charting or Animation Libraries**
* **Difficulty**: Stepping through CPU scheduling Gantt charts, sorting algorithms, Big-O growth, and TCP 3-way handshakes across screen sizes without external visualization libraries caused state-sync bugs and layout shifts.
* **Resolution**: Built deterministic state-machine steppers in React that compute immutable execution frames so learners can step forward, backward, or reset cleanly using Tailwind CSS.


3. **File Uploads & Persistence Without an External Database**
* **Difficulty**: Supporting `.pdf`, `.md`, and `.txt` PYQ uploads and live Curator Studio edits without setting up PostgreSQL, MongoDB, or Firebase required safe disk writes and access control.
* **Resolution**: Implemented Express middleware with file-type/extension checks, local `data/` storage, and server-verified Bearer token authentication via `CURATOR_PASSCODE`.


4. **Unified TypeScript Dev & Production Workflow**
* **Difficulty**: Running a TypeScript Express API alongside Vite can introduce port mismatches, CORS friction, or build issues.
* **Resolution**: Proxied `/api/*` requests through Vite during `npm run dev` (`tsx`) and served the built `dist/` bundle plus `/api/*` endpoints together on port `3000` in production (`npm run build` and `npm start`).



---

## Getting Started

### Prerequisites

* **Node.js 22.6+** (required for native `node server.ts --prod` execution; `npm run dev` runs on Node 20+ via `tsx`)
* **npm 10+** and **Visual Studio Code** (or any preferred code editor)
* Modern web browser (e.g., Chrome, Firefox, Safari, Edge)

### Installation & Local Run in VS Code

1. Clone the repository:
```bash
git clone https://github.com/harshitpatidar-git/e-sphere.git

```


2. Navigate into the project folder and install dependencies:
```bash
cd e-sphere
npm install

```


3. Open the project in **VS Code** (`File -> Open Folder...`), open the integrated terminal (`Ctrl + \`` on Windows/Linux or `Cmd + ``on macOS), and create your local`.env`file from`.env.example`:
* **Windows (PowerShell):**
```powershell
Copy-Item .env.example .env

```


* **macOS / Linux:**
```bash
cp .env.example .env

```




*(Optional: set `CURATOR_PASSCODE="your-strong-passcode"` inside `.env`, or leave it blank to use the one-time setup form inside Curator Studio.)*
4. Start the full-stack development server:
```bash
npm run dev

```


*(Or press `F5` in VS Code to launch via `.vscode/launch.json`.)*
5. Open **http://localhost:3000** in your browser.

### Production Build & Demonstration Walkthrough

```bash
npm run build
npm start

```

Serves the production build and `/api/*` routes on port `3000` (or `process.env.PORT`).

* **Curriculum & Topic Workspace**: Switch between **B.Tech CSE**, **BCA**, and **MCA**, then open *CPU Scheduling* or *Normalization* to inspect the curated video, **Short Notes & Code**, **Long / Detailed Notes**, **Exam Notes & Viva Flashcards**, and **Download .md**.
* **Interactive Sandboxes**: Step through the **CPU Scheduling Gantt Simulator** or **Big-O Growth Explorer**.
* **Exam Hubs & PYQ Archive**: Explore **UGC NET CS (Paper 1 & Paper 2 Code 87)** and **GATE CS**, test self-check MCQs, and upload/filter/download a sample `.pdf` or `.md` paper by **Year** and **Month**.
* **Curator Studio**: Unlock with your passcode to publish a new topic live and verify persistence across page refresh.

---

## Deploy Anywhere (Open-Source)

E-Sphere runs cleanly on any VPS, PaaS, or container host with zero proprietary cloud lock-in:

* **Docker Compose (VPS / Self-Hosted)** — includes a persistent `esphere_data` volume and `/api/health` check:
  ```bash
  docker compose up -d --build
  ```
* **Render** — push your fork and create a new Blueprint using the included `render.yaml` (`healthCheckPath: /api/health`).
* **Railway** — connect your repo; `railway.json` automatically builds the multi-stage Node 22 `Dockerfile` and serves on `PORT`.
* **Custom Domain & SEO** — set `APP_URL=https://yourdomain.in` in your environment so the dynamic `/robots.txt` and `/sitemap.xml` routes emit canonical URLs alongside Schema.org `WebApplication` JSON-LD, OpenGraph tags, and per-view document titles. Submit `/sitemap.xml` to Google Search Console after launch.

---

## White-Label & Monetization Setup (Razorpay / Gumroad / Stripe)

Customize branding and connect your own hosted payment links purely through `.env` variables (see `.env.example` — **never store secret API keys in the frontend**):

| Variable | Purpose |
| :--- | :--- |
| `VITE_BRAND_NAME` | Site brand name shown in header, footer, Plans view, and page titles (default: `E-Sphere`) |
| `VITE_SITE_TAGLINE` | Subtitle used in SEO titles |
| `VITE_CONTACT_EMAIL` | Optional support / B2B inquiry `mailto:` link |
| `VITE_TELEGRAM_URL` / `VITE_WHATSAPP_URL` / `VITE_YOUTUBE_URL` | Optional community links shown on the Plans page |
| `VITE_SOURCE_REPO_URL` | Optional link to your open-source GitHub fork |
| `VITE_PRO_CHECKOUT_URL` | Razorpay Payment Page, Gumroad, LemonSqueezy, or Stripe link for the Pro Pass (₹299) |
| `VITE_CRASH_PACK_URL` | Hosted checkout link for the One-Time Crash Pack (₹149) |
| `VITE_PLACEMENT_KIT_URL` | Hosted checkout link for the MCA / B.Tech Placement Kit (₹249) |
| `VITE_LIVE_COHORT_URL` | Hosted checkout link for the Live Cohort & Doubt Batch (₹699) |
| `VITE_B2B_INQUIRY_URL` | Inquiry or checkout link for the College / Coaching White-Label License (₹15,000+) |

Paid buttons remain gracefully disabled with a setup hint until their corresponding `VITE_*` URL is provided.

---

## Technologies Used

* **Frontend & UI**: TypeScript, React, Tailwind CSS, Vite
* **Backend & Persistence**: Node.js, Express, `tsx`, local file-system storage (`data/`) with Bearer token auth (`CURATOR_PASSCODE`)
* **Tooling & Deployment**: Git, GitHub Actions (`.github/workflows/ci.yml`), VS Code, Docker, Docker Compose, Render (`render.yaml`), Railway (`railway.json`)

---

## Contributing

Contributions, issues, and feature requests are welcome! Feel free to open an issue or submit a pull request on the repository issues page.

---

## Show Your Support

Give a ⭐️ if you find **E-Sphere** helpful for Computer Science coursework, UGC NET, or GATE CS preparation!

---

## License

This project is open source and licensed under the **MIT License** — see the [`LICENSE`](./LICENSE) file for full details.
