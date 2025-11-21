// subjects.js
import { db, single } from "./supabase.js";

// Load all subjects (admin)
export async function loadAllSubjects() {
  const { data, error } = await db.select("subjects", "*");
  return error ? [] : data;
}

// Load subjects taught by a teacher
export async function loadTeacherSubjects(teacherId) {
  const { data, error } = await db.select("teacher_subjects", "*", {
    teacher_id: teacherId
  });
  if (error) return [];

  const subjectIds = data.map(x => x.subject_id);

  const { data: subjects } = await supabase
    .from("subjects")
    .select("*")
    .in("id", subjectIds);

  return subjects || [];
}

// Get one subject
export async function getSubjectById(id) {
  const result = await db.select("subjects", "*", { id });
  return single(result);
}
