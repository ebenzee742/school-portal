// students.js
import { db, single } from "./supabase.js";

// Load all students in a class
export async function loadStudentsByClass(classId) {
  const { data, error } = await db.select("students", "*", { class_id: classId });
  return error ? [] : data;
}

// Get one student
export async function getStudent(id) {
  const result = await db.select("students", "*", { id });
  return single(result);
}

// Get student by exam number
export async function getStudentByExamNo(examNo) {
  const result = await db.select("students", "*", { exam_no: examNo });
  return single(result);
}

// For admin: update student
export async function updateStudent(id, data) {
  return await db.update("students", { id }, data);
}

// Create student (Admin)
export async function addStudent(data) {
  return await db.insert("students", data);
}
