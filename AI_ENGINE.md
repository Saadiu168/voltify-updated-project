# Voltify AI Recommendation Engine (v1)

The recommendation engine is implemented as a PostgreSQL function for maximum performance and low latency.

## Logic: `recommend_workers`
**Inputs**: 
- `p_user_lat`: User's latitude
- `p_user_lng`: User's longitude
- `p_service_type`: The service category (e.g., 'Electrician')

**Ranking Criteria**:
1.  **Proximity**: Nearest workers first (using Haversine formula).
2.  **Quality**: Highest rating.
3.  **Availability**: Only show `is_available = TRUE`.

```sql
CREATE OR REPLACE FUNCTION public.recommend_workers(
    p_user_lat DOUBLE PRECISION,
    p_user_lng DOUBLE PRECISION,
    p_service_type TEXT
)
RETURNS TABLE (
    worker_id UUID,
    name TEXT,
    distance_km DOUBLE PRECISION,
    rating FLOAT
) AS $$
BEGIN
    RETURN QUERY
    SELECT 
        w.id as worker_id,
        u.name,
        (6371 * acos(
            cos(radians(p_user_lat)) * cos(radians(w.location_lat)) * 
            cos(radians(w.location_lng) - radians(p_user_lng)) + 
            sin(radians(p_user_lat)) * sin(radians(w.location_lat))
        )) AS distance_km,
        w.rating
    FROM public.workers w
    JOIN public.users u ON w.id = u.id
    WHERE p_service_type = ANY(w.skills)
      AND w.is_available = TRUE
      AND w.is_verified = TRUE
    ORDER BY distance_km ASC, w.rating DESC
    LIMIT 3;
END;
$$ LANGUAGE plpgsql STABLE;
```

## Future Upgrade (Phase 2)
In Phase 2, we will replace this with a **Supabase Edge Function** that:
1.  Fetches candidate workers.
2.  Sends worker profiles + user history to **OpenAI (GPT-4o)**.
3.  Asks the model to rank them based on "best fit" (e.g., matching specific bio keywords to user needs).
4.  Returns the ranked list.
