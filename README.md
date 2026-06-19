# AgriBot — AI Farming Assistant

A complete farming assistant web app with AI chat, beginner roadmap, learning resources, and live weather conditions.

---

## Folder Structure

```
agribot-complete/
├── artifacts/
│   ├── agribot/          → Frontend (React + Vite)
│   └── api-server/       → Backend (Express + Node.js)
├── lib/
│   ├── db/               → Database schema (PostgreSQL + Drizzle)
│   ├── api-spec/         → OpenAPI contract
│   ├── api-client-react/ → Auto-generated React hooks
│   └── api-zod/          → Auto-generated Zod validators
├── package.json          → Root workspace config
├── pnpm-workspace.yaml   → pnpm monorepo settings
└── tsconfig.base.json    → Shared TypeScript config
```

---

## Tech Stack

- **Frontend**: React 19, Vite, Tailwind CSS, shadcn/ui
- **Backend**: Node.js, Express 5, TypeScript
- **AI**: Groq API (free) — llama-3.3-70b model
- **Database**: PostgreSQL + Drizzle ORM
- **Weather**: Open-Meteo API (free, no key needed)

---

## Setup Instructions

### Step 1 — Install Tools

Install these if you don't have them:
- **Node.js 18+**: https://nodejs.org
- **pnpm**: Run `npm install -g pnpm` in terminal
- **PostgreSQL**: https://postgresql.org/download

### Step 2 — Get a Free Groq API Key

1. Go to https://console.groq.com and sign up (free, no credit card)
2. Click "API Keys" → "Create API Key"
3. Copy the key (starts with `gsk_...`)

### Step 3 — Set Environment Variables

Create a `.env` file in the `artifacts/api-server/` folder:
```
GROQ_API_KEY=your_groq_key_here
DATABASE_URL=postgresql://localhost/agribot
PORT=8080
```

### Step 4 — Create the Database

Open your terminal and run:
```bash
psql -c "CREATE DATABASE agribot;"
```

### Step 5 — Install Dependencies

From the root project folder, run:
```bash
pnpm install
```

### Step 6 — Push Database Schema

```bash
pnpm --filter @workspace/db run push
```

### Step 7 — Run the Backend

```bash
PORT=8080 pnpm --filter @workspace/api-server run dev
```

### Step 8 — Run the Frontend (new terminal)

```bash
PORT=5173 BASE_PATH=/ pnpm --filter @workspace/agribot run dev
```

### Step 9 — Open in Browser

Go to: **http://localhost:5173**

---

## Features

- AI farming chat (powered by Groq — free)
- Conversation history saved to database
- Farming topic cards (crop selection, soil, irrigation, pest control)
- Beginner roadmap (8-step guide)
- Learning resources library
- Live weather widget with farming tips

---

## Need Help?

The easiest way to run AgriBot is directly on **Replit** where everything is pre-configured.
