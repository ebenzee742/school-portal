// checker.js
import { validatePIN, markPINUsed } from "./pins.js";
import { getStudentByExamNo } from "./students.js";
import { loadStudentResults } from "./results.js";
import { getSession } from "./sessions.js";

// Full result check process
export async function checkResults(examNo, pin, session_id, term) {
  const validation = await validatePIN(examNo, pin, session_id, term);
  if (!validation.valid) return { error: "Invalid or used PIN" };

  const student = await getStudentByExamNo(examNo);
  if (!student) return { error: "Student not found" };

  const results = await loadStudentResults(student.id, session_id, term);
  const session = await getSession(session_id);

  // Mark PIN as used
  await markPINUsed(validation.pinRecord.id);

  return {
    student,
    results,
    session
  };
}
