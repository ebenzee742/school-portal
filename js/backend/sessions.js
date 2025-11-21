// sessions.js
import { db, single } from "./supabase.js";

// Load active sessions
export async function loadSessions() {
  const { data, error } = await supabase
    .from("academic_sessions")
    .select("*")
    .order("session_name", { ascending: false });

  return error ? [] : data;
}

// Get session by ID
export async function getSession(id) {
  const result = await db.select("academic_sessions", "*", { id });
  return single(result);
}

// Get active session only
export async function getActiveSession() {
  const { data, error } = await supabase
    .from("academic_sessions")
    .select("*")
    .eq("is_active", true)
    .limit(1);

  return data?.length ? data[0] : null;
}
