// results.js
import { db, single } from "./supabase.js";
import { classHasCA3 } from "./classes.js";

// Upload a student's result
export async function uploadResult(data) {
  const hasCA3 = classHasCA3(data.level);

  const resultData = {
    student_id: data.student_id,
    teacher_id: data.teacher_id,
    subject_id: data.subject_id,
    class_id: data.class_id,
    term: data.term,
    session_id: data.session_id,

    ca1: data.ca1,
    ca2: data.ca2,
    ca3: hasCA3 ? data.ca3 : 0,  // Auto-disable CA3 for secondary

    exam_score: data.exam_score,
    total_score:
      (data.ca1 || 0) +
      (data.ca2 || 0) +
      (hasCA3 ? (data.ca3 || 0) : 0) +
      (data.exam_score || 0)
  };

  // Prevent duplicate entries (unique constraint)
  const { data: existing } = await supabase
    .from("results")
    .select("*")
    .match({
      student_id: data.student_id,
      subject_id: data.subject_id,
      term: data.term,
      session_id: data.session_id
    });

  if (existing?.length > 0) {
    // Update existing result
    return await supabase
      .from("results")
      .update(resultData)
      .match({
        student_id: data.student_id,
        subject_id: data.subject_id,
        term: data.term,
        session_id: data.session_id
      });
  }

  // Insert new result
  return await supabase.from("results").insert(resultData);
}

// Load results for result checker
export async function loadStudentResults(studentId, sessionId, term) {
  const { data, error } = await supabase
    .from("results")
    .select(`
      *,
      subjects(subject_name),
      classes(class_name, level)
    `)
    .match({
      student_id: studentId,
      session_id: sessionId,
      term: term
    });

  return error ? [] : data;
}

// Load results for teacher's dashboard
export async function loadClassResults(classId, sessionId, term) {
  const { data, error } = await supabase
    .from("results")
    .select(`
      *,
      students(name, exam_no),
      subjects(subject_name)
    `)
    .match({
      class_id: classId,
      session_id: sessionId,
      term: term
    });

  return error ? [] : data;
}
