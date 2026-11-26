# E-Sphere — Computer Science Learning & Competitive Exam Hub

E-Sphere is a full-stack Computer Science e-learning web application built with **TypeScript, React, Tailwind CSS, Vite, and Express**. Designed for **B.Tech CSE, BCA, MCA, NTA UGC NET Computer Science & Applications (Paper 1 & Paper 2 Code 87), and GATE CS** students, E-Sphere eliminates hours of searching across playlists by pairing every subject and chapter with **one hand-filtered best YouTube lecture**, **Short Notes**, **Long / Detailed Study Notes**, copyable Python & SQL snippets, interactive CS sandboxes, and an open student **PYQ Archive**.

## Complete Curriculum Coverage
- **10 Core CS Subjects (B.Tech CSE · BCA · MCA)**:
  1. Data Structures & Algorithms (`CS-201`)
  2. Computer Organization & Digital Logic (`CS-202`)
  3. Object-Oriented Programming & Python (`CS-204`)
  4. Operating Systems (`CS-301`)
  5. Database Management Systems & SQL (`CS-302`)
  6. Computer Networks (`CS-303`)
  7. Theory of Computation & Compiler Design (`CS-304`)
  8. Software Engineering & Testing (`CS-305`)
  9. System Design & Architecture (`CS-401`)
  10. Artificial Intelligence & Machine Learning (`CS-402`)
- **Per-Topic Workspace**: 1 filtered best YouTube video (direct clickable link + optional inline embed + chapter timestamps), **Short Notes & Code**, **Long / Detailed Notes**, **Exam Notes & Viva Flashcards**, Markdown `.md` export, and print-ready study sheets.
- **6 Interactive CS Concept Sandboxes**: Big-O Growth Explorer, Comparison Sort Stepper, CPU Scheduling Gantt Simulator, Database Normalization Stepper (UNF–BCNF + SQL DDL), TCP 3-Way Handshake State Machine, and OOP Dynamic Dispatch Explorer.
- **UGC NET & GATE CS Exam Hubs**: Complete official syllabi — all 10 units of UGC NET Paper 1, all 10 units of UGC NET Paper 2 (Code 87), and all GATE CS sections — each with curated videos, **Short Notes**, **Detailed Long Notes**, self-check MCQs, and Markdown packs.
- **Community PYQ Archive**: Open upload & download hub where students or faculty can contribute previous year question papers (`.pdf`, `.md`, `.txt`) tagged by exam, paper, **year**, and **month**.
- **Curator Studio**: Protected by server-verified Bearer token authentication (`CURATOR_PASSCODE` env variable or one-time first-run passcode setup).

---

## Run & Demonstrate Locally on Your Laptop in VS Code

### Prerequisites
- **Node.js 22.6+** (required for native `node server.ts --prod` execution; `npm run dev` works on Node 20+ via `tsx`)
- **npm 10+** and **VS Code**

### Quick Start in VS Code
1. Open this project folder in **VS Code** (`File -> Open Folder...`).
2. Open the integrated terminal (`Ctrl + \`` on Windows/Linux or `Cmd + \`` on macOS) and install dependencies:
   ```bash
   npm install
   ```
3. Create your local `.env` file from `.env.example`:
   - **Windows (PowerShell):**
     ```powershell
     Copy-Item .env.example .env
     ```
   - **macOS / Linux:**
     ```bash
     cp .env.example .env
     ```
   *(Optional: set `CURATOR_PASSCODE="your-strong-passcode"` inside `.env`, or leave it blank to use the one-time setup form inside Curator Studio during your demo.)*
4. Start the full-stack server:
   ```bash
   npm run dev
   ```
   *(Or press `F5` in VS Code to launch via `.vscode/launch.json`.)*
5. Open **http://localhost:3000** in your browser.

### Production Build & Local Verification
```bash
npm run build
npm start
```
Runs the production Express server serving `dist/` and all `/api/*` endpoints on port `3000` (or `process.env.PORT`).

---

## 5-Minute Laptop Demo Walkthrough
1. **Degree Filtering (`Curriculum` tab)**: Toggle between **B.Tech CSE**, **BCA**, and **MCA** to show all 10 university CS subjects and click the direct YouTube button on any chapter.
2. **Topic Workspace**: Open *CPU Scheduling* or *Normalization* to walk through **Best Video** (direct YouTube link + inline embed), **Short Notes & Code**, **Long / Detailed Notes**, **Exam Notes & Flashcards**, and **Download .md**.
3. **Interactive Sandboxes (`Sandboxes` tab)**: Step live through the **CPU Scheduling Gantt Simulator** or **Big-O Growth Explorer** to demonstrate hands-on learning.
4. **Competitive Exam Hubs (`Exam Hubs` tab)**: Switch between **UGC NET CS (Paper 1 & Paper 2 Code 87)** and **GATE CS**, toggle between Short Notes and Detailed Notes, and test a self-check MCQ.
5. **Student PYQ Uploads (`Previous Year Papers (PYQs)` inside Exam Hubs)**: Upload a sample `.pdf` or `.md` paper with Year and Month, then immediately filter and download it.
6. **Curator Studio (Top-right button)**: Unlock with your passcode to publish a new topic or subject live and watch it persist across page refresh.

---

## Push & Deploy to GitHub (`harshitpatidar-git`)

1. Create an empty repository named **`e-sphere`** on GitHub at **https://github.com/new** under your account **`harshitpatidar-git`** (do not initialize with a README).
2. Run these commands from the project root in your VS Code terminal:
   ```bash
   git init
   git add .
   git commit -m "Deploy E-Sphere: Full CS Curriculum, UGC NET & GATE CS Hubs, PYQ Archive"
   git branch -M main
   git remote add origin https://github.com/harshitpatidar-git/e-sphere.git
   git push -u origin main
   ```
   *(Local `.env` secrets and runtime `data/` files are safely ignored by `.gitignore`. GitHub Actions `.github/workflows/ci.yml` will automatically run typecheck and build verification on every push.)*

### Deploy Live from `https://github.com/harshitpatidar-git/e-sphere`

Because E-Sphere includes an Express backend (for saving student progress, Curator Studio edits, and PYQ file uploads), deploy the GitHub repository to a Node/Docker host rather than static-only GitHub Pages:

- **Option 1 — Render / Railway (Fastest Free/Hobby Setup)**:
  1. Connect **`harshitpatidar-git/e-sphere`** on [Render](https://render.com) or [Railway](https://railway.app) as a **Web Service**.
  2. Set **Build Command** to `npm install && npm run build` and **Start Command** to `npm start`.
  3. Add environment variable `CURATOR_PASSCODE` with your chosen passcode.
  4. *(Optional)* Attach a persistent volume at `/app/data` so uploaded PYQs and progress survive redeployments.
- **Option 2 — Docker / Cloud Run**:
  ```bash
  docker build -t e-sphere .
  docker run -p 3000:3000 -e CURATOR_PASSCODE="your-strong-passcode" e-sphere
  ```
