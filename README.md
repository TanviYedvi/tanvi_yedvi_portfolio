# Tanvi Yedvi - Portfolio
Next.js, TypeScript, Tailwind CSS, Framer Motion, Lucide.

## Contact form
Get a free key at https://web3forms.com and set NEXT_PUBLIC_WEB3FORMS_KEY
(in `.env.local` locally, and in Vercel's environment variables). The form appears once it is set.

Content is in `lib/data.ts`; the resume is `public/resume.pdf`.

## Run locally (Node.js 20.9 or newer)
    npm install
    npm run dev        # http://localhost:3000

## Deploy to Vercel
1. The code is in https://github.com/TanviYedvi/tanvi_yedvi_portfolio.
2. On https://vercel.com sign in with GitHub, choose Add New > Project, and import the repository.
3. Add the environment variable NEXT_PUBLIC_WEB3FORMS_KEY, then click Deploy.
4. After changing content, push again; Vercel redeploys automatically.

Projects are edited in `lib/projects.ts`.
