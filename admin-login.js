// admin-login.js

// Create the client safely
let supabase;

document.addEventListener("DOMContentLoaded", () => {
    const SUPABASE_URL = "https://vwuigtxxnmteqrixkkul.supabase.co";
    const SUPABASE_ANON_KEY = "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InZ3dWlndHh4bm10ZXFyaXhra3VsIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NjM0NTYzNDQsImV4cCI6MjA3OTAzMjM0NH0.e7eNj_4AB3AHeJFxGrZotO6y_g9lx54UsJHAAHlhwWs";

    // Guaranteed safe way to initialize supabase
    supabase = window.supabase.createClient(SUPABASE_URL, SUPABASE_ANON_KEY);
});


async function loginAdmin() {
    const adminId = document.getElementById("adminId").value.trim();
    const pin = document.getElementById("adminPin").value.trim();
    const errorMsg = document.getElementById("errorMsg");

    errorMsg.style.display = "none";

    if (!adminId || !pin) {
        errorMsg.innerText = "Enter Admin ID and PIN";
        errorMsg.style.display = "block";
        return;
    }

    const { data, error } = await supabase
        .from("admins")
        .select("*")
        .eq("admin_id", adminId)
        .eq("pin", pin)
        .maybeSingle();

    if (error) {
        console.error(error);
        errorMsg.innerText = "Server error occurred.";
        errorMsg.style.display = "block";
        return;
    }

    if (!data) {
        errorMsg.innerText = "Invalid Admin ID or PIN.";
        errorMsg.style.display = "block";
        return;
    }

    // Store session
    sessionStorage.setItem("adminData", JSON.stringify(data));

    // Redirect
    window.location.href = "admin-dashboard.html";
}
