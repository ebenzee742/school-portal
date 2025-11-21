// supabase.js
import { supabase } from "../supabase-config.js";

// Helper: simple query wrapper
export const db = {
  select: async (table, columns = "*", match = {}) => {
    return await supabase.from(table).select(columns).match(match);
  },

  insert: async (table, data) => {
    return await supabase.from(table).insert(data);
  },

  update: async (table, match, data) => {
    return await supabase.from(table).update(data).match(match);
  },

  delete: async (table, match) => {
    return await supabase.from(table).delete().match(match);
  }
};

// Helper: get single row
export const single = (result) => {
  if (result.error) return null;
  return result.data?.length ? result.data[0] : null;
};
