
const form = document.getElementById("registrationForm");

const successSection = document.getElementById("successSection");

const userDetails = document.getElementById("userDetails");

const registerAgain = document.getElementById("registerAgain");


form.addEventListener("submit", function(event) {

    event.preventDefault();

    // Get values from input fields
    const username = document.getElementById("username").value;
    const birthday = document.getElementById("birthday").value;
    const email = document.getElementById("email").value;

    // Create an object containing user details
    const user = {
        username: username,
        birthday: birthday,
        email: email
    };

    // Get previously registered users
    let users = JSON.parse(localStorage.getItem("users")) || [];

    // Add new user
    users.push(user);

    // Save users in localStorage
    localStorage.setItem("users", JSON.stringify(users));

    // Display submitted details
    displayUsers();

    // Hide form and show success section
    form.classList.add("hidden");

    successSection.classList.remove("hidden");

});


// Display all registered users

function displayUsers() {

    let users = JSON.parse(localStorage.getItem("users")) || [];

    userDetails.innerHTML = "";

    users.forEach(function(user, index) {

        userDetails.innerHTML += `
            <tr>
                <td>${index + 1}</td>
                <td>${user.username}</td>
                <td>${user.birthday}</td>
                <td>${user.email}</td>
                <td>
                    <button class="delete-btn" data-index="${index}">
                        Delete
                    </button>
                </td>
            </tr>
        `;

    });

}


// Delete selected user
userDetails.addEventListener("click", function(event) {

    if (event.target.classList.contains("delete-btn")) {

        let index = Number(event.target.dataset.index);

        let users = JSON.parse(localStorage.getItem("users")) || [];

        if (confirm("Are you sure you want to delete this user?")) {

            users.splice(index, 1);

            localStorage.setItem("users", JSON.stringify(users));

            displayUsers();

        }

    }

});

// Register another user
registerAgain.addEventListener("click", function() {

    form.reset();

    successSection.classList.add("hidden");

    form.classList.remove("hidden");

});
