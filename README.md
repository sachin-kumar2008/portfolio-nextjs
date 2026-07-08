# Sachin Kumar — Portfolio

Single-page Next.js (App Router) portfolio built from resume content.

## Run locally
```bash
npm install
npm run dev
```
Open http://localhost:3000

## Build for production
```bash
npm run build
npm start
```

## Deploy
Push this folder to GitHub and import it on vercel.com (zero config needed), or run `npx vercel`.

## Connect the contact form to Formspree
The contact form is wired up to submit to [Formspree](https://formspree.io), a free service that emails you every submission — no backend needed.

1. Go to https://formspree.io and sign up (free plan is fine).
2. Click **New Form**, name it anything (e.g. "Portfolio contact"), and set the email to `imsachin0606@gmail.com`.
3. Formspree gives you a Form ID that looks like `abcdwxyz` (from a URL like `https://formspree.io/f/abcdwxyz`).
4. Open `components/ContactForm.tsx` and replace:
   ```ts
   const FORMSPREE_ID = "your-form-id";
   ```
   with your real ID:
   ```ts
   const FORMSPREE_ID = "abcdwxyz";
   ```
5. Save, redeploy — submissions will now land straight in your inbox with a "Message sent 🎉" confirmation on the page.

Until you add your ID, the form falls back to opening the visitor's email app instead, so it always works.


- Content lives in `app/page.tsx` (TABS, SKILLS, PROJECTS arrays + section text).
- Colors/fonts live in `tailwind.config.ts` and `app/globals.css`.
- Replace the "SK" avatar block in the sidebar with a real photo using `next/image` if you'd like.
