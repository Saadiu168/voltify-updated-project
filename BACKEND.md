# Voltify Backend Documentation

This document outlines the backend architecture for Voltify, built on **Supabase**. It includes the database schema, security policies, and API logic.

## 🚀 Getting Started

1.  **Create a Supabase Project**: Go to [supabase.com](https://supabase.com) and create a new project.
2.  **Run the Schema**: Copy the contents of `supabase_schema.sql` and run it in the **SQL Editor** of your Supabase dashboard.
3.  **Enable Auth**: 
    *   Go to **Authentication > Providers**.
    *   Enable **Phone** (OTP) and **Email** providers.
4.  **Enable Realtime**: The schema already includes `ALTER PUBLICATION supabase_realtime ADD TABLE public.messages;`. Ensure Realtime is enabled in the table settings for `messages`.

---

## 📊 Database Schema

### Tables
- `users`: Core user profiles (synced with Supabase Auth).
- `workers`: Extended profiles for service providers.
- `services`: List of available service categories (e.g., Electrician).
- `bookings`: Transactional records for service requests.
- `conversations`: Chat rooms between users and workers.
- `messages`: Individual chat messages (Realtime enabled).
- `reviews`: User feedback and ratings for workers.

### Relationships
- **User to Worker**: 1:1 (A user can apply to be a worker).
- **User to Booking**: 1:M (A user can have many bookings).
- **Worker to Booking**: 1:M (A worker can handle many bookings).
- **Conversation to Message**: 1:M (A chat has many messages).

---

## 🔒 Security (RLS)

Row Level Security is enabled on all tables to ensure data privacy:
- **Bookings**: Only the user who booked and the assigned worker can view/update the booking.
- **Messages**: Only participants of the parent conversation can read or send messages.
- **Users**: Users can only modify their own profile data.
- **Admins**: Have a special `role = 'admin'` that allows managing services and viewing all users.

---

## 🛠 API Logic (RPCs)

We use PostgreSQL functions (RPCs) for complex logic:

### 1. `get_or_create_conversation(user_id, worker_id)`
Ensures a single conversation exists between a specific user and worker.
```sql
-- Example call via Supabase client
const { data, error } = await supabase.rpc('get_or_create_conversation', {
  p_user_id: 'user-uuid',
  p_worker_id: 'worker-uuid'
});
```

### 2. `handle_new_user()`
A trigger that automatically creates a record in the `public.users` table whenever a user signs up via Supabase Auth.

---

## 💬 Real-time Chat Setup

To listen for new messages in a conversation:

```javascript
const channel = supabase
  .channel('chat-room')
  .on(
    'postgres_changes',
    {
      event: 'INSERT',
      schema: 'public',
      table: 'messages',
      filter: `conversation_id=eq.${conversationId}`,
    },
    (payload) => {
      console.log('New message:', payload.new);
    }
  )
  .subscribe();
```

---

## 📈 Scalability Features

- **Indexes**: Optimized for high-volume lookups on `user_id`, `worker_id`, and `status`.
- **Triggers**: Automatic rating calculation on the `workers` table when a new review is added.
- **Constraints**: Database-level validation for roles, ratings, and booking statuses.

---

## 📝 Example Queries

### Find Workers by Skill and City
```sql
SELECT u.name, w.skills, w.rating 
FROM workers w
JOIN users u ON w.id = u.id
WHERE 'Electrician' = ANY(w.skills) AND w.city = 'Karachi'
ORDER BY w.rating DESC;
```

### Create a Booking
```sql
INSERT INTO bookings (user_id, worker_id, service_id, price)
VALUES ('user-uuid', 'worker-uuid', 'service-uuid', 1500);
```
