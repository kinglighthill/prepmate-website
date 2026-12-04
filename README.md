This is a [Next.js](https://nextjs.org) project bootstrapped with [`create-next-app`](https://nextjs.org/docs/app/api-reference/cli/create-next-app).

## Getting Started

First, run the development server:

```bash
npm run dev
# or
yarn dev
# or
pnpm dev
# or
bun dev
```

Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

You can start editing the page by modifying `app/page.tsx`. The page auto-updates as you edit the file.

This project uses [`next/font`](https://nextjs.org/docs/app/building-your-application/optimizing/fonts) to automatically optimize and load [Geist](https://vercel.com/font), a new font family for Vercel.

## Learn More

To learn more about Next.js, take a look at the following resources:

- [Next.js Documentation](https://nextjs.org/docs) - learn about Next.js features and API.
- [Learn Next.js](https://nextjs.org/learn) - an interactive Next.js tutorial.

You can check out [the Next.js GitHub repository](https://github.com/vercel/next.js) - your feedback and contributions are welcome!

## Deploy on Vercel

The easiest way to deploy your Next.js app is to use the [Vercel Platform](https://vercel.com/new?utm_medium=default-template&filter=next.js&utm_source=create-next-app&utm_campaign=create-next-app-readme) from the creators of Next.js.

Check out our [Next.js deployment documentation](https://nextjs.org/docs/app/building-your-application/deploying) for more details.

## Partner webinar signup

`/partner/webinar` lists upcoming Prepmate Partner onboarding webinars from the Veracone CRM (`GET /api/v1/webinars`). Each session links to `/partner/webinar/[id]`, which shows its details and the registration form. Pages are rendered on the server and refreshed at most every 60s. The form posts to `/api/partner/webinar`, which forwards to the CRM (`POST /api/v1/webinars/register`), so the API key never reaches the browser. When no session is open, the list page shows a waitlist form instead.

| Variable | Example | Notes |
| --- | --- | --- |
| `CRM_API_URL` | `https://crm.example.com` | Base URL of the CRM (no trailing slash) |
| `CRM_API_KEY` | (secret) | CRM API key, created in the CRM under API keys |

Locally, put them in `.env.local`. On Netlify, set them under **Site settings → Environment variables** and redeploy. Without them the page still renders (no sessions listed) and the form answers with a friendly "temporarily unavailable" message.
