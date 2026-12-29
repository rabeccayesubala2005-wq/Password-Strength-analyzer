function checkPassword() {

    // Get password and HTML elements
    let password = document.getElementById("password").value;
    let result = document.getElementById("result");
    let bar = document.getElementById("strength-bar");

    // Start score
    let score = 0;

    // Check password conditions
    if (password.length >= 8) {
        score++;
    }

    if (/[A-Z]/.test(password)) {
        score++;
    }

    if (/[a-z]/.test(password)) {
        score++;
    }

    if (/[0-9]/.test(password)) {
        score++;
    }

    if (/[^A-Za-z0-9]/.test(password)) {
        score++;
    }

    // Display password strength
    if (password.length === 0) {

        result.innerText = "Please enter a password.";
        result.style.color = "black";

        bar.style.width = "0%";
        bar.style.backgroundColor = "transparent";

    }
    else if (score <= 2) {

        result.innerText = "Weak Password";
        result.style.color = "red";

        bar.style.width = "25%";
        bar.style.backgroundColor = "red";

    }
    else if (score <= 4) {

        result.innerText = "Moderate Password";
        result.style.color = "orange";

        bar.style.width = "60%";
        bar.style.backgroundColor = "orange";

    }
    else {

        result.innerText = "Strong Password";
        result.style.color = "green";

        bar.style.width = "100%";
        bar.style.backgroundColor = "green";

    }
}


// Show and hide password
function togglePassword() {

    let password = document.getElementById("password");
    let button = document.getElementById("toggleButton");

    if (password.type === "password") {

        password.type = "text";
        button.innerText = "Hide";

    }
    else {

        password.type = "password";
        button.innerText = "Show";

    }
}