const API_URL = "https://campus-lost-found-8dtm.onrender.com/api/items";
const CLAIM_URL = "https://campus-lost-found-8dtm.onrender.com/api/claims";

const itemsContainer = document.getElementById("itemsContainer");
const searchInput = document.getElementById("searchInput");
const categoryFilter = document.getElementById("categoryFilter");
const locationFilter = document.getElementById("locationFilter");
const typeFilter = document.getElementById("typeFilter");
const searchBtn = document.getElementById("searchBtn");

// Load items
async function loadItems(queryString = "") {
    try {
        itemsContainer.innerHTML = "<p>Loading items...</p>";

        const url = queryString
            ? `${API_URL}?${queryString}`
            : API_URL;

        const response = await fetch(url);

        if (!response.ok) {
            throw new Error("Failed to load items");
        }

        const items = await response.json();

        itemsContainer.innerHTML = "";

        if (items.length === 0) {
            itemsContainer.innerHTML = "<p>No items found.</p>";
            return;
        }

        items.forEach(item => {
            const card = document.createElement("div");
            card.className = "item-card";

            const title = document.createElement("h3");
            title.textContent = item.name;

            const type = document.createElement("p");
            type.textContent = "Type: " + item.type;

            const category = document.createElement("p");
            category.textContent = "Category: " + item.category;

            const location = document.createElement("p");
            location.textContent = "Location: " + item.location;

            const description = document.createElement("p");
            description.textContent = item.description;

            card.append(title, type, category, location, description);

            if (item.type === "Found" && item.status === "Available") {
                const claimBtn = document.createElement("button");
                claimBtn.textContent = "Claim This Item";

                claimBtn.addEventListener("click", () => {
                    submitClaim(item._id);
                });

                card.appendChild(claimBtn);
            }

            itemsContainer.appendChild(card);
        });

    } catch (error) {
        console.error(error);
        itemsContainer.innerHTML =
            "<p>Unable to connect to the server.</p>";
    }
}

// Submit claim
async function submitClaim(itemId) {
    const token = localStorage.getItem("token");

    if (!token) {
        alert("Please login before claiming an item.");
        window.location.href = "login.html";
        return;
    }

    const message = prompt("Explain why this item belongs to you:");

    if (!message || !message.trim()) {
        alert("Please enter a claim message.");
        return;
    }

    try {
        const response = await fetch(`${CLAIM_URL}/${itemId}`, {
            method: "POST",
            headers: {
                "Content-Type": "application/json",
                "Authorization": `Bearer ${token}`
            },
            body: JSON.stringify({
                message: message.trim()
            })
        });

        const data = await response.json();

        if (!response.ok) {
            throw new Error(data.message || "Claim failed");
        }

        alert("Your claim was submitted successfully!");

    } catch (error) {
        alert(error.message);
    }
}

// Search
searchBtn.addEventListener("click", () => {
    const params = new URLSearchParams();

    params.append("keyword", searchInput.value.trim());
    params.append("category", categoryFilter.value);
    params.append("location", locationFilter.value.trim());
    params.append("type", typeFilter.value);

    loadItems(params.toString());
});

// Load homepage
loadItems();