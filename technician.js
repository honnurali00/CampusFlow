
const technicianName =
    sessionStorage.getItem("campusflowName") || "Technician";

document.getElementById("welcomeTitle").textContent =
    `Welcome, ${technicianName}! 👋`;

document.getElementById("userName").textContent = technicianName;

document.getElementById("userAvatar").textContent =
    technicianName.charAt(0).toUpperCase();

document.getElementById("todayDate").textContent =
    new Date().toLocaleDateString("en-IN", {
        day: "numeric",
        month: "short",
        year: "numeric"
    });

let reports =
    JSON.parse(localStorage.getItem("campusflowReports")) || [];

const workOrdersList = document.getElementById("workOrdersList");
const statusFilter = document.getElementById("statusFilter");

function saveReports() {
    localStorage.setItem("campusflowReports", JSON.stringify(reports));
}

// Update statistics
function updateStatistics() {
    document.getElementById("totalCount").textContent = reports.length;

    document.getElementById("pendingCount").textContent =
        reports.filter(r => r.status === "Pending").length;

    document.getElementById("progressCount").textContent =
        reports.filter(r => r.status === "In Progress").length;

    document.getElementById("resolvedCount").textContent =
        reports.filter(r => r.status === "Resolved").length;
}

// Display work orders
function displayWorkOrders() {

    const selectedStatus = statusFilter.value;

    const filteredReports = reports.filter(report =>
        selectedStatus === "All" || report.status === selectedStatus
    );

    workOrdersList.innerHTML = "";

    if (filteredReports.length === 0) {
        workOrdersList.innerHTML = `
            <div class="empty-state">
                <span>🧰</span>
                <h3>No work orders found</h3>
                <p>Try selecting a different status.</p>
            </div>
        `;

        updateStatistics();
        return;
    }

    filteredReports.slice().reverse().forEach(report => {

        const card = document.createElement("div");

        card.style.cssText = `
            padding: 22px 0;
            border-bottom: 1px solid #eee;
        `;

        const title = document.createElement("h3");
        title.textContent = report.title;
        title.style.marginBottom = "10px";

        const description = document.createElement("p");
        description.textContent = report.description;
        description.style.cssText =
            "font-size:13px;color:#777;margin-bottom:12px;";

        const details = document.createElement("p");
        details.textContent =
            `Room: ${report.classroom} | Category: ${report.category} | Priority: ${report.priority}`;
        details.style.cssText =
            "font-size:12px;color:#888;margin-bottom:12px;";

        const statusText = document.createElement("p");
        statusText.textContent = `Current Status: ${report.status}`;
        statusText.style.cssText =
            "font-weight:bold;font-size:13px;margin-bottom:12px;";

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
        updateButton.textContent = "Update Work Status";
        updateButton.className = "submit-btn";

        updateButton.addEventListener("click", () => {

            const index = reports.findIndex(r => r.id === report.id);

            if (index !== -1) {
                reports[index].status = statusSelect.value;

                saveReports();
                displayWorkOrders();
            }

        });

        card.append(
            title,
            description,
            details,
            statusText,
            statusSelect,
            updateButton
        );

        workOrdersList.appendChild(card);

    });

    updateStatistics();
}

// Filter
statusFilter.addEventListener("change", displayWorkOrders);

// Logout
document.getElementById("logoutBtn").addEventListener("click", () => {

    sessionStorage.removeItem("campusflowName");
    sessionStorage.removeItem("campusflowRole");

    window.location.href = "login.html";

});

// Sidebar navigation
document.querySelectorAll(".nav-link").forEach(link => {

    link.addEventListener("click", function() {

        document.querySelectorAll(".nav-link").forEach(item => {
            item.classList.remove("active");
        });

        this.classList.add("active");

    });

});

// Initial load
displayWorkOrders();
