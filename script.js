const apiUrl = "https://jsonplaceholder.typicode.com/users";
const userContainer = document.getElementById("user-container");
const errorMessage = document.getElementById("error-message");

async function fetchUsers() {
    errorMessage.textContent = "";
    userContainer.innerHTML = "<p>Loading users...</p>";

    try {
        const response = await fetch(apiUrl);

        if (!response.ok) {
            throw new Error(`HTTP Error: ${response.status}`);
        }

        const users = await response.json();
        displayUsers(users);

    } catch (error) {
        errorMessage.textContent = `Error: ${error.message}`;
        userContainer.innerHTML = "";
    }
}

function displayUsers(users) {
    userContainer.innerHTML = "";
    users.forEach(user => {
        const userCard = document.createElement("div");
        userCard.classList.add("user-card");

        userCard.innerHTML = `
            <h3>${user.name}</h3>
            <p><strong>Email:</strong> ${user.email}</p>
            <p><strong>Address:</strong> ${user.address.street}, ${user.address.city}</p>
        `;
        userContainer.appendChild(userCard);
    });
}

// Load data on page load
fetchUsers();