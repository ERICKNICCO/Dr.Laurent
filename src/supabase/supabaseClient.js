// src/supabase/supabaseClient.js
import { createClient } from "@supabase/supabase-js";

// Project URL (Supabase dashboard → Project Settings → Data API → Project URL)
const supabaseUrl = "https://fvhbnjhzqdprepsyuwgp.supabase.co";

// 🔁 PASTE THE PROJECT'S **anon / public** API KEY HERE.
// Supabase dashboard → Project Settings → API Keys → "anon public".
// This key is safe to ship in the frontend; Row Level Security protects the data.
const supabaseAnonKey =
  "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImZ2aGJuamh6cWRwcmVwc3l1d2dwIiwicm9sZSI6ImFub24iLCJpYXQiOjE3ODA5NDczMjYsImV4cCI6MjA5NjUyMzMyNn0.-ug_g4jMiGAnbBoAqJU5KcQsJRQDI3gUnC3Oo7oCeTo";

export const supabase = createClient(supabaseUrl, supabaseAnonKey);
