
const adminName =
    sessionStorage.getItem("campusflowName") || "Admin";

document.getElementById("welcomeTitle").textContent =
    `Welcome, ${adminName}! 👋`;

document.getElementById("userName").textContent = adminName;

document.getElementById("userAvatar").textContent =
    adminName.charAt(0).toUpperCase();

document.getElementById("todayDate").textContent =
    new Date().toLocaleDateString("en-IN", {
        day: "numeric",
        month: "short",
        year: "numeric"
    });

// Load browser demo data
let reports =
    JSON.parse(localStorage.getItem("campusflowReports")) || [];

let users =
    JSON.parse(localStorage.getItem("campusflowUsers")) || [];

const adminReports = document.getElementById("adminReports");
const usersList = document.getElementById("usersList");

const statusFilter = document.getElementById("statusFilter");
const priorityFilter = document.getElementById("priorityFilter");

// Save data
function saveReports() {
    localStorage.setItem("campusflowReports", JSON.stringify(reports));
}

function saveUsers() {
    localStorage.setItem("campusflowUsers", JSON.stringify(users));
}

// Update statistics
function updateStatistics() {

    document.getElementById("totalCount").textContent =
        reports.length;

    document.getElementById("pendingCount").textContent =
        reports.filter(r => r.status === "Pending").length;

    document.getElementById("progressCount").textContent =
        reports.filter(r => r.status === "In Progress").length;

    document.getElementById("resolvedCount").textContent =
        reports.filter(r => r.status === "Resolved").length;

    document.getElementById("userCount").textContent =
        users.length;

    document.getElementById("assignedCount").textContent =
        reports.filter(r => r.assignedTo && r.assignedTo.trim()).length;
}

// Helper for creating elements safely
function createElement(tag, className, text) {
    const element = document.createElement(tag);

    if (className) {
        element.className = className;
    }

    if (text !== undefined) {
        element.textContent = text;
    }

    return element;
}

// Display all reports
function displayReports() {

    const selectedStatus = statusFilter.value;
    const selectedPriority = priorityFilter.value;

    const filteredReports = reports.filter(report => {

        const statusMatches =
            selectedStatus === "All" ||
            report.status === selectedStatus;

        const priorityMatches =
            selectedPriority === "All" ||
            report.priority === selectedPriority;

        return statusMatches && priorityMatches;
    });

    adminReports.innerHTML = "";

    if (filteredReports.length === 0) {

        const empty = createElement(
            "div",
            "empty-state"
        );

        empty.append(
            createElement("span", "", "📭"),
            createElement("h3", "", "No reports found"),
            createElement(
                "p",
                "",
                "Try changing the filters or wait for new reports."
            )
        );

        adminReports.appendChild(empty);
        updateStatistics();
        return;
    }

    filteredReports.slice().reverse().forEach(report => {

        const card = createElement("div");

        card.style.cssText = `
            padding: 22px 0;
            border-bottom: 1px solid #eee;
        `;

        const title = createElement("h3", "", report.title);

        const description = createElement(
            "p",
            "muted",
            report.description
        );

        description.style.margin = "10px 0";

        const details = createElement(
            "p",
            "report-meta",
            `Room: ${report.classroom} | Category: ${report.category} | Priority: ${report.priority} | Date: ${report.date}`
        );

        details.style.marginBottom = "12px";

        const assignedText = createElement(
            "p",
            "report-meta",
            `Assigned technician: ${report.assignedTo || "Not assigned"}`
        );

        assignedText.style.marginBottom = "12px";

        // Technician assignment
        const assignmentLabel = createElement(
            "label",
            "",
            "Assign technician"
        );

        assignmentLabel.style.cssText =
            "display:block;font-size:13px;font-weight:bold;margin-bottom:8px;";

        const assignmentInput = createElement("input");

        assignmentInput.type = "text";
        assignmentInput.placeholder = "Enter technician name";
        assignmentInput.value = report.assignedTo || "";

        assignmentInput.style.cssText = `
            padding: 11px;
            border: 1px solid #ddd;
            border-radius: 9px;
            width: min(100%, 300px);
            margin-right: 10px;
            margin-bottom: 12px;
        `;

        const assignButton = createElement(
            "button",
            "submit-btn",
            "Save Assignment"
        );

        assignButton.type = "button";

        assignButton.addEventListener("click", () => {

            const technician = assignmentInput.value.trim();

            if (!technician) {
                alert("Please enter a technician name.");
                return;
            }

            const index = reports.findIndex(
                r => r.id === report.id
            );

            if (index !== -1) {
                reports[index].assignedTo = technician;
                saveReports();
                displayReports();
            }

        });

        // Status update
        const statusLabel = createElement(
            "label",
            "",
            "Update report status"
        );

        statusLabel.style.cssText =
            "display:block;font-size:13px;font-weight:bold;margin:15px 0 8px;";

        const statusSelect = createElement("select");

        statusSelect.style.cssText = `
            padding: 11px;
            border: 1px solid #ddd;
            border-radius: 9px;
            margin-right: 10px;
        `;

        ["Pending", "In Progress", "Resolved"].forEach(status => {

            const option = createElement("option", "", status);
            option.value = status;
            option.selected = report.status === status;

            statusSelect.appendChild(option);
        });

        const updateButton = createElement(
            "button",
            "submit-btn",
            "Update Status"
        );

        updateButton.type = "button";

        updateButton.addEventListener("click", () => {

            const index = reports.findIndex(
                r => r.id === report.id
            );

            if (index !== -1) {
                reports[index].status = statusSelect.value;

                saveReports();
                displayReports();
            }

        });

        // Delete report
        const deleteButton = createElement(
            "button",
            "",
            "Delete Report"
        );

        deleteButton.type = "button";

        deleteButton.style.cssText = `
            padding: 12px 16px;
            background: #ffe0dc;
            color: #c43f35;
            border: none;
            border-radius: 10px;
            cursor: pointer;
            margin-left: 8px;
            margin-top: 12px;
        `;

        deleteButton.addEventListener("click", () => {

            const confirmDelete = confirm(
                "Are you sure you want to delete this report?"
            );

            if (!confirmDelete) return;

            reports = reports.filter(
                r => r.id !== report.id
            );

            saveReports();
            displayReports();
        });

        card.append(
            title,
            description,
            details,
            assignedText,
            assignmentLabel,
            assignmentInput,
            assignButton,
            statusLabel,
            statusSelect,
            updateButton,
            deleteButton
        );

        adminReports.appendChild(card);

    });

    updateStatistics();
}

// User management
function displayUsers() {

    usersList.innerHTML = "";

    if (users.length === 0) {

        const empty = createElement(
            "div",
            "empty-state"
        );

        empty.append(
            createElement("span", "", "👥"),
            createElement("h3", "", "No user records"),
            createElement(
                "p",
                "",
                "Add a demo user record using the form above."
            )
        );

        usersList.appendChild(empty);
        updateStatistics();
        return;
    }

    users.forEach(user => {

        const row = createElement("div", "report-row");

        const details = createElement("div");

        const name = createElement(
            "div",
            "report-title",
            user.name
        );

        const email = createElement(
            "div",
            "report-meta",
            user.email
        );

        details.append(name, email);

        const role = createElement(
            "span",
            "priority Medium",
            user.role
        );

        const deleteButton = createElement(
            "button",
            "",
            "Remove"
        );

        deleteButton.type = "button";

        deleteButton.style.cssText = `
            background:#ffe0dc;
            color:#c43f35;
            border:0;
            padding:9px 13px;
            border-radius:9px;
            cursor:pointer;
        `;

        deleteButton.addEventListener("click", () => {

            if (!confirm(`Remove ${user.name} from the demo user list?`)) {
                return;
            }

            users = users.filter(item => item.id !== user.id);

            saveUsers();
            displayUsers();
        });

        row.append(details, role, deleteButton);
        usersList.appendChild(row);
    });

    updateStatistics();
}

// Add demo user record
document.getElementById("userForm").addEventListener(
    "submit",
    function(event) {

        event.preventDefault();

        const name =
            document.getElementById("newUserName").value.trim();

        const email =
            document.getElementById("newUserEmail").value.trim();

        const role =
            document.getElementById("newUserRole").value;

        const emailExists = users.some(
            user => user.email.toLowerCase() === email.toLowerCase()
        );

        if (emailExists) {
            document.getElementById("userMessage").textContent =
                "This email already exists in the demo user list.";

            document.getElementById("userMessage").style.color = "#c43f35";
            return;
        }

        const newUser = {
            id: Date.now(),
            name,
            email,
            role
        };

        users.push(newUser);

        saveUsers();
        displayUsers();

        this.reset();

        const message = document.getElementById("userMessage");

        message.textContent = "✓ Demo user record added!";
        message.style.color = "#31834d";

        setTimeout(() => {
            message.textContent = "";
        }, 3000);
    }
);

// Filters
statusFilter.addEventListener("change", displayReports);
priorityFilter.addEventListener("change", displayReports);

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
displayReports();
displayUsers();
updateStatistics();
