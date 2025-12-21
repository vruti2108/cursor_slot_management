# CEO Connect Management System (MERN)

Admin can review and approve connect requests; users submit a simple form. Approval sends a custom email via SMTP.

## 🚀 First Time Setup?

**👉 [Follow the complete setup guide →](SETUP.md)**

The setup guide includes step-by-step instructions, prerequisites, troubleshooting, and verification steps to ensure zero errors when cloning and running the project.

## Stack
- Backend: Express + MongoDB + TypeScript, Nodemailer (SMTP)
- Frontend: React (Vite + TS), react-hook-form + zod, React DatePicker, Toast notifications

## Quick start
1) Backend
```bash
cd backend
cp env.example .env   # add real secrets
npm install
npm run dev           # api on :4000
npm run seed          # optional: create admin user
```

2) Frontend
```bash
cd frontend
cp env.example .env   # optional: set VITE_API_URL (defaults to http://localhost:4000/api)
npm install
npm run dev           # web on :5173
```

## Features
- Public request form with per-field validation, calendar picker, custom errors, responsive UI, hover/focus styling.
- Admin login (JWT). Dashboard lists requests with status filters.
- Approve with optional custom message and date/time overrides; sends SMTP email to requester. Reject with note.
- Alerts for success/failure and inline errors for every field.

## Environment
Backend `.env` keys:
- `MONGO_URI`, `JWT_SECRET`, `SMTP_HOST`, `SMTP_PORT`, `SMTP_USER`, `SMTP_PASS`, `FROM_EMAIL`, `APP_URL`, `PORT`

Frontend `.env` (optional):
- `VITE_API_URL` (default `http://localhost:4000/api`)

## Scripts
- Backend: `npm run dev`, `npm run build`, `npm start`, `npm run seed`
- Frontend: `npm run dev`, `npm run build`, `npm run preview`

## Testing ideas (not implemented)
- Backend route/service tests mocking Nodemailer.
- Frontend component tests for form validation and dashboard actions with mock API.

