# Voltify Project Structure & Deployment Guide

## 📂 Next.js Frontend Structure (App Router)

```text
voltify-frontend/
├── src/
│   ├── app/                    # Next.js App Router
│   │   ├── (auth)/             # Auth group (Login, OTP)
│   │   ├── (dashboard)/        # Main app group
│   │   │   ├── workers/        # Worker discovery
│   │   │   ├── chat/           # Real-time chat
│   │   │   ├── bookings/       # Booking management
│   │   │   └── profile/        # User/Worker profile
│   │   ├── api/                # Client-side API proxies
│   │   │   └── stripe/         # Stripe webhook proxy (if needed)
│   │   ├── layout.tsx          # Root layout
│   │   └── page.tsx            # Landing page
│   ├── components/             # UI Components
│   │   ├── ui/                 # shadcn/ui primitives
│   │   ├── chat/               # Chat-specific components
│   │   ├── workers/            # Worker cards/lists
│   │   └── layout/             # Navbar, BottomNav
│   ├── hooks/                  # Custom React hooks (useChat, useAuth)
│   ├── lib/                    # Utilities (supabase-client, stripe-client)
│   ├── services/               # API service layers
│   ├── store/                  # State management (Zustand/Jotai)
│   └── types/                  # TypeScript definitions
├── public/                     # Static assets
├── .env.local                  # Environment variables
├── tailwind.config.js          # Tailwind configuration
└── package.json                # Dependencies
```

---

## 🚀 Deployment Steps

### 1. Supabase (Backend)
1.  **Initialize**: Run `supabase init` in your project root.
2.  **Schema**: Apply `supabase/schema.sql` via the Supabase Dashboard SQL Editor.
3.  **Auth**: Enable Phone OTP in **Authentication > Providers**.
4.  **Edge Functions**:
    *   Set secrets: `supabase secrets set STRIPE_SECRET_KEY=sk_test_...`
    *   Deploy: `supabase functions deploy create-stripe-session`
5.  **Realtime**: Ensure Realtime is toggled ON for `messages` and `notifications` tables.

### 2. Vercel (Frontend)
1.  **Connect**: Link your GitHub repository to Vercel.
2.  **Environment Variables**:
    *   `NEXT_PUBLIC_SUPABASE_URL`
    *   `NEXT_PUBLIC_SUPABASE_ANON_KEY`
    *   `STRIPE_SECRET_KEY`
    *   `NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY`
3.  **Build**: Vercel will auto-detect Next.js and deploy.

---

## 🔔 FCM Setup Guide

1.  **Firebase Console**: Create a project and enable **Cloud Messaging**.
2.  **Service Account**: Generate a private key and store it in Supabase Edge Function secrets.
3.  **Client-side**:
    *   Install `firebase` npm package.
    *   Initialize Firebase in `src/lib/firebase.ts`.
    *   Request permission and get token: `getToken(messaging, { vapidKey: '...' })`.
    *   Store the token in `public.users.fcm_token`.
4.  **Server-side**: Use the `fcm_token` from the `users` table to send push notifications via an Edge Function or Database Webhook.

---

## 💳 Stripe Integration Summary

1.  **Checkout**: Frontend calls the `create-stripe-session` Edge Function.
2.  **Redirect**: Frontend redirects the user to the returned Stripe URL.
3.  **Webhook**: Stripe sends a `checkout.session.completed` event to the `stripe-webhook` Edge Function.
4.  **Sync**: The Edge Function updates the database and triggers a notification.
