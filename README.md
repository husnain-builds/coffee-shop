# Brew Lab

An interactive coffee-shop landing page built with Next.js, React Three Fiber,
Three.js, Tailwind CSS, and Framer Motion.

## Local development

```bash
npm install
npm run dev
```

## Contact form

The contact form validates on the server and sends mail through Resend. Copy the
example environment file and add a Resend API key:

```bash
cp .env.example .env.local
```

Set `RESEND_API_KEY`, `CONTACT_TO_EMAIL`, and a `CONTACT_FROM_EMAIL` on a
domain verified in Resend. Keep `.env.local` private.

For Vercel deployment and environment management, install the CLI with
`npm i -g vercel`.

