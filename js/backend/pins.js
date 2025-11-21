// pins.js
import { db, single } from "./supabase.js";
import { getStudentByExamNo } from "./students.js";

// Generate random PIN
export function generateRandomPIN() {
  return Math.random().toString().slice(2, 8); // 6-digit PIN
}

// Create PIN record for a student
export async function createPIN(examNo, session_id, term, amount = 0) {
  const student = await getStudentByExamNo(examNo);
  if (!student) return { error: "Student not found" };

  const pin = generateRandomPIN();

  const { data, error } = await db.insert("pin_payments", {
    student_id: student.id,
    exam_no: examNo,
    session_id,
    term,
    amount_paid: amount,
    payment_status: "paid",
    pin_generated: pin,
    is_used: false
  });

  if (error) return { error };

  return { pin };
}

// Validate PIN for result checker
export async function validatePIN(examNo, pin, session_id, term) {
  const { data, error } = await supabase
    .from("pin_payments")
    .select("*")
    .match({
      exam_no: examNo,
      pin_generated: pin,
      session_id,
      term
    })
    .limit(1);

  if (error || !data.length) return { valid: false };

  const pinRecord = data[0];

  if (pinRecord.is_used)
    return { valid: false, used: true };

  return { valid: true, pinRecord };
}

// Mark PIN as used
export async function markPINUsed(pinId) {
  return await supabase
    .from("pin_payments")
    .update({
      is_used: true,
      used_at: new Date()
    })
    .match({ id: pinId });
}
