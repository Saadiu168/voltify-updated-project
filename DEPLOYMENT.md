# Voltify Project Structure & Deployment Guide

## 📂 Vite Frontend Structure (React SPA)

```text
voltify/
├── src/
│   ├── App.tsx                 # Main Routing & App Logic
│   ├── main.tsx                # Entry point
│   ├── components/             # UI Components
│   │   ├── ui/                 # shadcn/ui primitives
│   │   └── layout/             # Navbar, BottomNav
│   ├── data/                   # Mock Data & Constants
│   ├── lib/                    # Utilities (cn helper)
│   ├── pages/                  # Page Components (Home, Profile, etc.)
│   ├── services/               # API service layers (Supabase, Gemini)
│   └── index.css               # Global Styles & Tailwind
├── public/                     # Static assets
├── .env.example                # Environment variables template
├── vercel.json                 # Vercel SPA routing config
├── vite.config.ts              # Vite configuration
└── package.json                # Dependencies
```

---

## 🚀 Deployment Steps

### 1. Supabase (Backend)
1.  **Initialize**: Run `supabase init` in your project root.
2.  **Schema**: Apply `supabase/schema.sql` via the Supabase Dashboard SQL Editor.
3.  **Auth**: Enable Google Login or Phone OTP in **Authentication > Providers**.
4.  **Edge Functions**:
    *   Set secrets: `supabase secrets set STRIPE_SECRET_KEY=sk_test_...`
    *   Deploy: `supabase functions deploy create-stripe-session`
5.  **Realtime**: Ensure Realtime is toggled ON for `messages` and `notifications` tables.

### 2. Vercel (Frontend)
1.  **Connect**: Link your GitHub repository to Vercel.
2.  **Environment Variables**:
    *   `VITE_SUPABASE_URL`: Your Supabase Project URL.
    *   `VITE_SUPABASE_ANON_KEY`: Your Supabase Anon Key.
    *   `VITE_STRIPE_PUBLISHABLE_KEY`: Your Stripe Public Key.
    *   `GEMINI_API_KEY`: Your Google Gemini API Key.
3.  **Build Configuration**:
    *   **Framework Preset**: Vite (detected automatically).
    *   **Build Command**: `npm run build`.
    *   **Output Directory**: `dist`.
4.  **SPA Routing**: Ensure `vercel.json` exists in the root (already added) to prevent 404s on page refresh.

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
