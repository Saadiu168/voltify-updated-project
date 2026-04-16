# Voltify Supabase Edge Functions

These functions handle critical business logic, payment processing, and cross-table operations.

## 1. `create-stripe-session`
**Path**: `/supabase/functions/create-stripe-session/index.ts`
**Responsibility**: Initializes a Stripe Checkout session for a booking.

```typescript
import { serve } from "https://deno.land/std@0.168.0/http/server.ts"
import { createClient } from 'https://esm.sh/@supabase/supabase-js@2'
import Stripe from 'https://esm.sh/stripe@11.1.0'

const stripe = new Stripe(Deno.env.get('STRIPE_SECRET_KEY')!, {
  apiVersion: '2022-11-15',
})

serve(async (req) => {
  const { booking_id, user_id, amount, success_url, cancel_url } = await req.json()

  const session = await stripe.checkout.sessions.create({
    payment_method_types: ['card'],
    line_items: [{
      price_data: {
        currency: 'usd',
        product_data: { name: 'Voltify Service Booking' },
        unit_amount: Math.round(amount * 100),
      },
      quantity: 1,
    }],
    mode: 'payment',
    success_url,
    cancel_url,
    client_reference_id: booking_id,
    customer_email: (await getUserEmail(user_id)),
    metadata: { booking_id, user_id }
  })

  return new Response(JSON.stringify({ id: session.id, url: session.url }), {
    headers: { 'Content-Type': 'application/json' },
  })
})
```

## 2. `stripe-webhook`
**Path**: `/supabase/functions/stripe-webhook/index.ts`
**Responsibility**: Handles successful payments and updates booking status.

```typescript
import { serve } from "https://deno.land/std@0.168.0/http/server.ts"
import { createClient } from 'https://esm.sh/@supabase/supabase-js@2'
import Stripe from 'https://esm.sh/stripe@11.1.0'

const stripe = new Stripe(Deno.env.get('STRIPE_SECRET_KEY')!, {
  apiVersion: '2022-11-15',
})

serve(async (req) => {
  const signature = req.headers.get('stripe-signature')!
  const body = await req.text()
  
  let event
  try {
    event = stripe.webhooks.constructEvent(body, signature, Deno.env.get('STRIPE_WEBHOOK_SECRET')!)
  } catch (err) {
    return new Response(`Webhook Error: ${err.message}`, { status: 400 })
  }

  if (event.type === 'checkout.session.completed') {
    const session = event.data.object
    const booking_id = session.metadata.booking_id
    
    const supabase = createClient(Deno.env.get('SUPABASE_URL')!, Deno.env.get('SUPABASE_SERVICE_ROLE_KEY')!)
    
    // 1. Update Booking
    await supabase.from('bookings').update({ payment_status: 'paid', status: 'completed' }).eq('id', booking_id)
    
    // 2. Log Payment
    await supabase.from('payments').insert({
      booking_id,
      user_id: session.metadata.user_id,
      amount: session.amount_total / 100,
      status: 'succeeded',
      stripe_session_id: session.id
    })
    
    // 3. Send Notification
    await supabase.rpc('send_push_notification', { 
      user_id: session.metadata.user_id, 
      title: 'Payment Successful', 
      body: 'Your booking has been confirmed and paid.' 
    })
  }

  return new Response(JSON.stringify({ received: true }), { status: 200 })
})
```

## 3. `send-message`
**Path**: `/supabase/functions/send-message/index.ts`
**Responsibility**: Sends a message and triggers a push notification to the recipient.

```typescript
import { serve } from "https://deno.land/std@0.168.0/http/server.ts"
import { createClient } from 'https://esm.sh/@supabase/supabase-js@2'

serve(async (req) => {
  const { conversation_id, sender_id, message } = await req.json()
  const supabase = createClient(Deno.env.get('SUPABASE_URL')!, Deno.env.get('SUPABASE_SERVICE_ROLE_KEY')!)

  // 1. Insert Message
  const { data: msg, error } = await supabase.from('messages').insert({
    conversation_id, sender_id, message
  }).select().single()

  // 2. Find Recipient
  const { data: conv } = await supabase.from('conversations').select('user_id, worker_id').eq('id', conversation_id).single()
  const recipient_id = conv.user_id === sender_id ? conv.worker_id : conv.user_id

  // 3. Trigger FCM (via another internal service or RPC)
  await supabase.from('notifications').insert({
    user_id: recipient_id,
    title: 'New Message',
    body: message.substring(0, 50),
    type: 'chat',
    data: { conversation_id }
  })

  return new Response(JSON.stringify(msg), { status: 200 })
})
```
