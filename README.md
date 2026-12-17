# CSU Planner

A student planner based on the supplied UI references. Frontend: Nuxt 3. Backend: NestJS + Prisma + SQLite.

## Requirements
- Node.js 20+
- npm

## 1. Start the backend
```bash
cd backend
cp .env.example .env
npm install
npx prisma generate
npx prisma migrate dev --name init
npm run start:dev
```
Backend runs at http://localhost:4000. Uploaded images are served from `/uploads`.

## 2. Start the frontend
In another terminal:
```bash
cd frontend
cp .env.example .env
npm install
npm run dev
```
Open http://localhost:3000.

## Notes
- Register an account first. The demo includes email/password login and JWT authentication.
- Password reset is implemented as a development flow: the API returns a reset token in its response. In production, send that token through an email provider and never expose it in the response.
- MFA screen is a UI step placeholder. Connect an authenticator/TOTP provider before treating it as production MFA.
- SQLite is used for easy local setup. You can change the Prisma datasource to PostgreSQL for deployment.
- Images are stored in `backend/uploads`. The Settings page lets each user upload a profile picture, planner background, and CSU logo.
