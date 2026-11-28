
const facultyName = sessionStorage.getItem("campusflowName") || "Faculty";

document.getElementById("welcomeTitle").textContent =
    `Welcome, ${facultyName}! 👋`;

document.getElementById("userName").textContent = facultyName;

document.getElementById("userAvatar").textContent =
    facultyName.charAt(0).toUpperCase();

document.getElementById("todayDate").textContent =
    new Date().toLocaleDateString("en-IN", {
        day: "numeric",
        month: "short",
        year: "numeric"
    });

// Use the same browser storage as the student dashboard
let reports = JSON.parse(localStorage.getItem("campusflowReports")) || [];

const facultyReports = document.getElementById("facultyReports");
const statusFilter = document.getElementById("statusFilter");

function saveReports() {
    localStorage.setItem("campusflowReports", JSON.stringify(reports));
}

function updateStatistics() {
    document.getElementById("totalCount").textContent = reports.length;

    document.getElementById("pendingCount").textContent =
        reports.filter(r => r.status === "Pending").length;

    document.getElementById("progressCount").textContent =
        reports.filter(r => r.status === "In Progress").length;

    document.getElementById("resolvedCount").textContent =
        reports.filter(r => r.status === "Resolved").length;
}

function displayReports() {
    const selectedStatus = statusFilter.value;

    const filteredReports = reports.filter(report =>
        selectedStatus === "All" || report.status === selectedStatus
    );

    facultyReports.innerHTML = "";

    if (filteredReports.length === 0) {
        facultyReports.innerHTML = `
            <div class="empty-state">
                <span>📭</span>
                <h3>No reports found</h3>
                <p>There are no reports in this category.</p>
            </div>
        `;

        updateStatistics();
        return;
    }

    filteredReports.slice().reverse().forEach(report => {
        const card = document.createElement("div");
        card.style.cssText = `
            padding: 20px 0;
            border-bottom: 1px solid #eee;
        `;

        const heading = document.createElement("h3");
        heading.textContent = report.title;
        heading.style.marginBottom = "8px";

        const description = document.createElement("p");
        description.textContent = report.description;
        description.style.cssText =
            "color:#777;font-size:13px;margin-bottom:10px;";

        const details = document.createElement("p");
        details.textContent =
            `Classroom: ${report.classroom} | Category: ${report.category} | Priority: ${report.priority}`;
        details.style.cssText =
            "font-size:12px;color:#888;margin-bottom:14px;";

        const statusLabel = document.createElement("p");
        statusLabel.textContent = `Current status: ${report.status}`;
        statusLabel.style.cssText =
            "font-size:13px;font-weight:bold;margin-bottom:10px;";

        const statusSelect = document.createElement("select");

        ["Pending", "In Progress", "Resolved"].forEach(status => {
            const option = document.createElement("option");
            option.value = status;
            option.textContent = status;
            option.selected = report.status === status;
            statusSelect.appendChild(option);
        });

        statusSelect.style.cssText = `
            padding: 10px;
            border: 1px solid #ddd;
            border-radius: 9px;
            margin-right: 10px;
        `;

        const updateButton = document.createElement("button");
        updateButton.textContent = "Update Status";
        updateButton.className = "submit-btn";

        updateButton.addEventListener("click", () => {
            const index = reports.findIndex(r => r.id === report.id);

            if (index !== -1) {
                reports[index].status = statusSelect.value;
                saveReports();
                displayReports();
            }
        });

        card.append(
            heading,
            description,
            details,
            statusLabel,
            statusSelect,
            updateButton
        );

        facultyReports.appendChild(card);
    });

    updateStatistics();
}

statusFilter.addEventListener("change", displayReports);

document.getElementById("logoutBtn").addEventListener("click", () => {
    sessionStorage.removeItem("campusflowName");
    sessionStorage.removeItem("campusflowRole");
    window.location.href = "login.html";
});

document.querySelectorAll(".nav-link").forEach(link => {
    link.addEventListener("click", function() {
        document.querySelectorAll(".nav-link").forEach(item => {
            item.classList.remove("active");
        });

        this.classList.add("active");
    });
});

displayReports();
