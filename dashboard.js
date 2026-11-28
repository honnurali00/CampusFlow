
const issueForm = document.getElementById("issueForm");
const reportsList = document.getElementById("reportsList");

const userName = sessionStorage.getItem("campusflowName") || "Student";

document.getElementById("welcomeTitle").textContent =
    `Welcome back, ${userName}! 👋`;

document.getElementById("userName").textContent = userName;

document.getElementById("userAvatar").textContent =
    userName.charAt(0).toUpperCase();

document.getElementById("todayDate").textContent =
    new Date().toLocaleDateString("en-IN", {
        day: "numeric",
        month: "short",
        year: "numeric"
    });

// Load reports from this browser
let reports = JSON.parse(localStorage.getItem("campusflowReports")) || [];

function saveReports() {
    localStorage.setItem("campusflowReports", JSON.stringify(reports));
}

// Update dashboard statistics
function updateStatistics() {
    document.getElementById("totalCount").textContent = reports.length;

    document.getElementById("pendingCount").textContent =
        reports.filter(report => report.status === "Pending").length;

    document.getElementById("progressCount").textContent =
        reports.filter(report => report.status === "In Progress").length;

    document.getElementById("resolvedCount").textContent =
        reports.filter(report => report.status === "Resolved").length;
}

// Display reports
function displayReports() {
    if (reports.length === 0) {
        reportsList.innerHTML = `
            <div class="empty-state">
                <span>📭</span>
                <h3>No reports yet</h3>
                <p>Your submitted reports will appear here.</p>
            </div>
        `;

        updateStatistics();
        return;
    }

    reportsList.innerHTML = "";

    reports.slice().reverse().forEach(report => {
        const row = document.createElement("div");
        row.className = "report-row";

        const details = document.createElement("div");

        const title = document.createElement("div");
        title.className = "report-title";
        title.textContent = report.title;

        const meta = document.createElement("div");
        meta.className = "report-meta";
        meta.textContent =
            `${report.classroom} • ${report.category} • ${report.date}`;

        details.append(title, meta);

        const priority = document.createElement("span");
        priority.className = `priority ${report.priority}`;
        priority.textContent = report.priority;

        const status = document.createElement("span");
        status.className =
            `status ${report.status.replaceAll(" ", "-")}`;
        status.textContent = report.status;

        row.append(details, priority, status);
        reportsList.appendChild(row);
    });

    updateStatistics();
}

// Submit a new issue
issueForm.addEventListener("submit", function(event) {
    event.preventDefault();

    const newReport = {
        id: Date.now(),
        title: document.getElementById("issueTitle").value.trim(),
        category: document.getElementById("issueCategory").value,
        classroom: document.getElementById("classroom").value.trim(),
        priority: document.getElementById("priority").value,
        description: document.getElementById("issueDescription").value.trim(),
        status: "Pending",
        date: new Date().toLocaleDateString("en-IN")
    };

    if (
        !newReport.title ||
        !newReport.category ||
        !newReport.classroom ||
        !newReport.priority ||
        !newReport.description
    ) {
        return;
    }

    reports.push(newReport);
    saveReports();
    displayReports();

    issueForm.reset();

    const message = document.getElementById("formMessage");
    message.textContent = "✓ Your report has been submitted!";
    message.style.color = "#31834d";

    setTimeout(() => {
        message.textContent = "";
    }, 3500);
});

// Logout
document.getElementById("logoutBtn").addEventListener("click", function() {
    sessionStorage.removeItem("campusflowName");
    sessionStorage.removeItem("campusflowRole");
    window.location.href = "login.html";
});

// Sidebar active link
document.querySelectorAll(".nav-link").forEach(link => {
    link.addEventListener("click", function() {
        document.querySelectorAll(".nav-link").forEach(item => {
            item.classList.remove("active");
        });

        this.classList.add("active");
    });
});

// Initial dashboard load
displayReports();
