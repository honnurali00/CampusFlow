
// CampusFlow - Demo Login System

const DEMO_EMAIL = "demo@campusflow.com";
const DEMO_PASSWORD = "campus123";

const dashboardPages = {
    Student: "student-dashboard.html",
    Faculty: "faculty-dashboard.html",
    Technician: "technician-dashboard.html",
    Admin: "admin-dashboard.html"
};

// LOGIN
const loginForm = document.getElementById("loginForm");

if (loginForm) {
    loginForm.addEventListener("submit", function (event) {
        event.preventDefault();

        const email = document.getElementById("loginEmail").value.trim();
        const password = document.getElementById("loginPassword").value;
        const role = document.getElementById("loginRole").value;
        const message = document.getElementById("loginMessage");

        if (
            email === DEMO_EMAIL &&
            password === DEMO_PASSWORD &&
            dashboardPages[role]
        ) {
            sessionStorage.setItem("campusflowName", "Demo Student");
            sessionStorage.setItem("campusflowRole", role);

            window.location.href = dashboardPages[role];
        } else {
            message.textContent =
                "Invalid demo credentials. Please check and try again.";
        }
    });
}

// LOGOUT
document.addEventListener("click", function (event) {
    if (event.target.closest("#logoutBtn")) {
        sessionStorage.clear();
        window.location.href = "login.html";
    }
});
