// supabase-config.js
const SUPABASE_URL = 'https://vwuigtxxnmteqrixkkul.supabase.co';
const SUPABASE_ANON_KEY = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InZ3dWlndHh4bm10ZXFyaXhra3VsIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NjM0NTYzNDQsImV4cCI6MjA3OTAzMjM0NH0.e7eNj_4AB3AHeJFxGrZotO6y_g9lx54UsJHAAHlhwWs';

// Initialize Supabase
const supabase = window.supabase.createClient(SUPABASE_URL, SUPABASE_ANON_KEY);