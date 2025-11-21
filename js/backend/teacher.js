// teacher.js
import { loadTeacherClasses } from "./classes.js";
import { loadTeacherSubjects } from "./subjects.js";
import { loadStudentsByClass } from "./students.js";
import { loadSessions } from "./sessions.js";
import { uploadResult } from "./results.js";

// Load teacher dashboard data
export async function loadTeacherDashboard(teacherId) {
  const classes = await loadTeacherClasses(teacherId);
  const subjects = await loadTeacherSubjects(teacherId);
  const sessions = await loadSessions();

  return {
    classes,
    subjects,
    sessions
  };
}

// Upload result (wrapper)
export async function teacherSubmitResult(payload) {
  return await uploadResult(payload);
}
