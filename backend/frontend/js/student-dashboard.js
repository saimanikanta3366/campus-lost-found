const API_URL = "https://campus-lost-found-8dtm.onrender.com/api/claims/my-claims";

const token = localStorage.getItem("token");
const user = JSON.parse(localStorage.getItem("user") || "null");

const claimsContainer = document.getElementById("claimsContainer");
const welcomeMessage = document.getElementById("welcomeMessage");
const logoutBtn = document.getElementById("logoutBtn");

// Check login
if (!token) {
    window.location.href = "login.html";
}

// Display student name
if (user && user.name) {
    welcomeMessage.textContent = "Welcome, " + user.name + "!";
}

// Load student claims
async function loadClaims() {
    try {
        const response = await fetch(API_URL, {
            headers: {
                Authorization: `Bearer ${token}`
            }
        });

        if (!response.ok) {
            throw new Error("Unable to load your claims");
        }

        const claims = await response.json();

        claimsContainer.innerHTML = "";

        if (claims.length === 0) {
            claimsContainer.innerHTML = "<p>You have not submitted any claims yet.</p>";
            return;
        }

        claims.forEach(claim => {
            const card = document.createElement("div");
            card.className = "item-card";

            const title = document.createElement("h3");
            title.textContent = claim.item?.name || "Item";

            const status = document.createElement("p");
            status.textContent = "Claim Status: " + claim.status;

            const message = document.createElement("p");
            message.textContent = "Your Message: " + claim.message;

            card.append(title, status, message);
            claimsContainer.appendChild(card);
        });

    } catch (error) {
        claimsContainer.textContent = error.message;
    }
}

// Logout
logoutBtn.addEventListener("click", () => {
    localStorage.removeItem("token");
    localStorage.removeItem("user");
    window.location.href = "login.html";
});

loadClaims();