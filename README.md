# Quil website

The public landing page for [Quil](https://github.com/priyanshu-programs/Quil), built with Next.js. This is a separate project from Quil's local Python and Markdown workspace.

## Run locally

```bash
npm install
npm run dev
```

Open `http://localhost:3000`.

## Check

```bash
npm run lint
npm run build
```

## Deploy

Push this folder to its own GitHub repository, such as `priyanshu-programs/quil-site`, and import that repository into Vercel as a Next.js project. No environment variables are required for Vercel's generated URL. When you add a custom domain, set `NEXT_PUBLIC_SITE_URL` to its full `https://` URL so social preview links use that domain.

Do not put client transcripts, documents, pricing, business files, or other local Quil material in this repository. The page uses only the tracked Quil logo and a labelled example based on Quil's public README.
