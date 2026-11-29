const API_URL = "https://campus-lost-found-8dtm.onrender.com/api";

const token = localStorage.getItem("token");
const user = JSON.parse(localStorage.getItem("user") || "null");

const statsContainer = document.getElementById("statsContainer");
const claimsContainer = document.getElementById("claimsContainer");
const logoutBtn = document.getElementById("logoutBtn");

// Check admin access
if (!token || !user || user.role !== "admin") {
    window.location.href = "login.html";
}

// Load dashboard statistics
async function loadStats() {
    try {
        const response = await fetch(`${API_URL}/dashboard/stats`, {
            headers: {
                Authorization: `Bearer ${token}`
            }
        });

        if (!response.ok) {
            throw new Error("Unable to load statistics");
        }

        const stats = await response.json();

        statsContainer.innerHTML = `
            <div class="item-card">
                <h3>Total Students</h3>
                <p>${stats.totalStudents}</p>
            </div>

            <div class="item-card">
                <h3>Total Items</h3>
                <p>${stats.totalItems}</p>
            </div>

            <div class="item-card">
                <h3>Lost Items</h3>
                <p>${stats.lostItems}</p>
            </div>

            <div class="item-card">
                <h3>Found Items</h3>
                <p>${stats.foundItems}</p>
            </div>

            <div class="item-card">
                <h3>Total Claims</h3>
                <p>${stats.totalClaims}</p>
            </div>

            <div class="item-card">
                <h3>Pending Claims</h3>
                <p>${stats.pendingClaims}</p>
            </div>
        `;

    } catch (error) {
        statsContainer.textContent = error.message;
    }
}

// Load all student claims
async function loadClaims() {
    try {
        const response = await fetch(`${API_URL}/claims`, {
            headers: {
                Authorization: `Bearer ${token}`
            }
        });

        if (!response.ok) {
            throw new Error("Unable to load claims");
        }

        const claims = await response.json();

        claimsContainer.innerHTML = "";

        if (claims.length === 0) {
            claimsContainer.textContent = "No claims available.";
            return;
        }

        claims.forEach(claim => {
            const card = document.createElement("div");
            card.className = "item-card";

            const title = document.createElement("h3");
            title.textContent = claim.item?.name || "Unknown Item";

            const student = document.createElement("p");
            student.textContent =
                "Student: " + (claim.student?.name || "Unknown");

            const email = document.createElement("p");
            email.textContent =
                "Email: " + (claim.student?.email || "Not available");

            const message = document.createElement("p");
            message.textContent = "Message: " + claim.message;

            const status = document.createElement("p");
            status.textContent = "Status: " + claim.status;

            card.append(title, student, email, message, status);

            if (claim.status === "Pending") {
                const approveBtn = document.createElement("button");
                approveBtn.textContent = "Approve";
                approveBtn.onclick = () =>
                    updateClaim(claim._id, "Approved");

                const rejectBtn = document.createElement("button");
                rejectBtn.textContent = "Reject";
                rejectBtn.onclick = () =>
                    updateClaim(claim._id, "Rejected");

                card.append(approveBtn, rejectBtn);
            }

            claimsContainer.appendChild(card);
        });

    } catch (error) {
        claimsContainer.textContent = error.message;
    }
}

// Approve or reject a claim
async function updateClaim(claimId, status) {
    try {
        const response = await fetch(`${API_URL}/claims/${claimId}`, {
            method: "PUT",
            headers: {
                "Content-Type": "application/json",
                Authorization: `Bearer ${token}`
            },
            body: JSON.stringify({ status })
        });

        const data = await response.json();

        if (!response.ok) {
            throw new Error(data.message || "Unable to update claim");
        }

        alert("Claim " + status + " successfully!");

        loadClaims();
        loadStats();

    } catch (error) {
        alert(error.message);
    }
}

// Logout
logoutBtn.addEventListener("click", () => {
    localStorage.removeItem("token");
    localStorage.removeItem("user");
    window.location.href = "login.html";
});

// Load dashboard
if (token && user && user.role === "admin") {
    loadStats();
    loadClaims();
}