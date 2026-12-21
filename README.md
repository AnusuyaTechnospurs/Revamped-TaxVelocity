# Tax Velocity

## Run the Stripe payment demo

Use Node.js 20.9 or later. Copy `.env.example` to `.env.local` if you do not have a local environment file. Add a Stripe sandbox secret key and generate a unique `PAYMENT_DEMO_ADMIN_PASSWORD` of at least 24 characters.

```powershell
npm ci
npm run dev -- --hostname 127.0.0.1 --port 3005
```

Open `/payment-demo` to start a test checkout. `/payment-demo/admin` shows sandbox subscriptions and transactions after you enter the admin password. A completed checkout goes to `/payment-demo/confirmation` and then to the hosted Stripe invoice.

### Confirmation email

Sign in to the Stripe CLI with the same sandbox account used by the app and run the following in a second terminal.

```powershell
stripe listen --events invoice.paid --forward-to http://127.0.0.1:3005/api/payment-demo/webhook
```

Set `STRIPE_WEBHOOK_SECRET` in `.env.local` to the signing secret shown by the listener. Set `BREVO_API_KEY` and `PAYMENT_DEMO_EMAIL_FROM` using a verified Brevo sender. Set `PAYMENT_DEMO_EMAIL_ENABLED=true` to send confirmation to the address entered in Checkout. Restart Next.js and keep the listener running while testing with a fresh Stripe sandbox checkout and an inbox you control.

### Hosted demo

The GitHub Pages workflow exports the marketing UI as static files. Deploy the payment demo to a Next.js server or a host that supports Next.js API routes. Use `npm run build` and `npm start` with `STATIC_DEMO_BUILD` unset. Set the environment variables through the host's secret settings, set `PAYMENT_DEMO_ORIGIN` to the public HTTPS origin, and register the sandbox `invoice.paid` webhook at `/api/payment-demo/webhook`. Use the signing secret from that endpoint for the hosted environment.
