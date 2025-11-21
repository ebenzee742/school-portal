const SUPABASE_URL = "https://vwuigtxxnmteqrixkkul.supabase.co";
const SUPABASE_ANON_KEY = "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InZ3dWlndHh4bm10ZXFyaXhra3VsIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NjM0NTYzNDQsImV4cCI6MjA3OTAzMjM0NH0.e7eNj_4AB3AHeJFxGrZotO6y_g9lx54UsJHAAHlhwWs";

const supabase = window.supabase.createClient(SUPABASE_URL, SUPABASE_ANON_KEY);

async function loginTeacher() {
    const identifier = document.getElementById("teacherId").value.trim();
    const pin = document.getElementById("teacherPin").value.trim();
    const errorBox = document.getElementById("errorMsg");

    if (!identifier || !pin) {
        errorBox.style.display = "block";
        errorBox.textContent = "Please enter your Teacher ID/Email and PIN.";
        return;
    }

    // Try login by teacher_id
    let { data: teacher, error } = await supabase
        .from("teachers")
        .select("*")
        .or(`teacher_id.eq.${identifier},email.eq.${identifier}`)
        .eq("pin", pin)
        .maybeSingle();

    if (error || !teacher) {
        errorBox.style.display = "block";
        errorBox.textContent = "Invalid Teacher ID/Email or PIN.";
        return;
    }

    // Save session
    sessionStorage.setItem("teacherData", JSON.stringify(teacher));

    // Redirect to dashboard
    window.location.href = "teacher-dashboard.html";
}
