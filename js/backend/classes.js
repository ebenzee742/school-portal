// classes.js
import { db, single } from "./supabase.js";

// Load all classes (admin)
export async function loadAllClasses() {
  const { data, error } = await db.select("classes", "*");
  if (error) return [];

  return data.sort((a, b) => a.class_name.localeCompare(b.class_name));
}

// Load classes assigned to a teacher
export async function loadTeacherClasses(teacherId) {
  const { data, error } = await db.select("classes", "*", {
    form_teacher_id: teacherId
  });

  return error ? [] : data;
}

// Get a single class
export async function getClassById(id) {
  const result = await db.select("classes", "*", { id });
  return single(result);
}

// Determine if CA3 should show
export function classHasCA3(level) {
  return ["primary", "nursery", "preschool"].includes(level.toLowerCase());
}
