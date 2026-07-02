# AI Cover Letter Generator

Paste a job description, upload your resume (PDF or DOCX), and get a tailored cover letter you can edit, copy, or download as a PDF.

## Structure

- `client/` — React + TypeScript frontend (Vite)
- `server/` — Node + Express + TypeScript backend

## Setup

1. **Backend**

   ```bash
   cd server
   npm install
   cp .env.example .env
   # edit .env and set OPENAI_API_KEY
   npm run dev
   ```

   Runs on http://localhost:3001

2. **Frontend** (in a separate terminal)

   ```bash
   cd client
   npm install
   npm run dev
   ```

   Runs on http://localhost:5173 and proxies `/api` requests to the backend.

Open http://localhost:5173 in your browser.

## Notes

- The OpenAI API key is only ever used server-side (`server/.env`), never exposed to the browser.
- Default model is `gpt-4o-mini`, configurable via `OPENAI_MODEL` in `server/.env`.
- Resume uploads are limited to 5MB and must be `.pdf` or `.docx`.
