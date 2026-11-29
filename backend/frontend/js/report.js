const API_URL = "https://campus-lost-found-8dtm.onrender.com/api/items";

const reportForm = document.getElementById("reportForm");
const message = document.getElementById("message");

const token = localStorage.getItem("token");

// Check login
if (!token) {
    window.location.href = "login.html";
}

// Submit item report
reportForm.addEventListener("submit", async (event) => {
    event.preventDefault();

    const itemData = {
        name: document.getElementById("name").value.trim(),
        category: document.getElementById("category").value,
        description: document.getElementById("description").value.trim(),
        location: document.getElementById("location").value.trim(),
        date: document.getElementById("date").value,
        type: document.getElementById("type").value
    };

    try {
        message.textContent = "Submitting your report...";

        const response = await fetch(API_URL, {
            method: "POST",
            headers: {
                "Content-Type": "application/json",
                "Authorization": `Bearer ${token}`
            },
            body: JSON.stringify(itemData)
        });

        const data = await response.json();

        if (!response.ok) {
            throw new Error(data.message || "Report submission failed");
        }

        message.textContent = "Item reported successfully!";
        reportForm.reset();

    } catch (error) {
        message.textContent = error.message;
    }
});