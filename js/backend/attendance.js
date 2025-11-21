// attendance.js
import { db, single } from "./supabase.js";

// Mark attendance for a student
export async function markAttendance({ student_id, class_id, date, status }) {
  const record = {
    student_id,
    class_id,
    date,
    status
  };

  // Check if attendance already exists for that day
  const { data: existing } = await supabase
    .from("attendance")
    .select("*")
    .match({ student_id, date })
    .limit(1);

  if (existing?.length > 0) {
    // Update record
    return await supabase
      .from("attendance")
      .update(record)
      .match({ student_id, date });
  }

  // Insert new record
  return await supabase.from("attendance").insert(record);
}

// Get attendance for a class (for a specific day)
export async function getClassAttendance(class_id, date) {
  const { data, error } = await supabase
    .from("attendance")
    .select(`
      *,
      students(name, exam_no)
    `)
    .match({ class_id, date });

  return error ? [] : data;
}

// Get attendance history for a student
export async function getStudentAttendance(student_id) {
  const { data, error } = await supabase
    .from("attendance")
    .select("*")
    .match({ student_id })
    .order("date", { ascending: false });

  return error ? [] : data;
}
