// supabase-client.js
import { createClient } from 'https://cdn.jsdelivr.net/npm/@supabase/supabase-js/+esm'

// TODO: Replace with your Supabase Project URL and Anon Key
const SUPABASE_URL = 'https://bpjjwgljwvegvkggeysw.supabase.co';
const SUPABASE_ANON_KEY = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImJwamp3Z2xqd3ZlZ3ZrZ2dleXN3Iiwicm9sZSI6ImFub24iLCJpYXQiOjE3Nzk3NzUzMDcsImV4cCI6MjA5NTM1MTMwN30.QJJZ0bUbg4x7Rw3zb1FnMXbXDZ4VcSCKnoIwU0EJ8tM';

export const supabase = createClient(SUPABASE_URL, SUPABASE_ANON_KEY);