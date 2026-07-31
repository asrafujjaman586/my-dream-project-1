// ============================
// SafePath Login System
// ============================

// HTML Elements

// ===========================
// Remember Me Load
// ===========================


const loginForm = document.querySelector("#loginForm");

const loginInput = document.querySelector("#loginInput");

const password = document.querySelector("#password");

const remember = document.querySelector("#remember");

const togglePassword = document.querySelector("#togglePassword");

const loginError = document.querySelector("#loginError");

const passwordError = document.querySelector("#passwordError");

const successCard = document.querySelector("#successCard");



const savedLogin = localStorage.getItem("savedLogin");

if (savedLogin) {

    loginInput.value = savedLogin;

    remember.checked = true;

}

// ============================
// Show / Hide Password
// ============================

togglePassword.addEventListener("click", function () {

    if (password.type === "password") {

        password.type = "text";

        togglePassword.textContent = "🙈";

    }

    else {

        password.type = "password";

        togglePassword.textContent = "👁️";

    }

});


// ============================
// Login Validation
// ============================

loginForm.addEventListener("submit", function (event) {

    event.preventDefault();

    loginError.textContent = "";

    passwordError.textContent = "";

    let valid = true;


    const input = loginInput.value.trim();

    const pass = password.value.trim();


    // Empty Check

    if (input === "") {

        loginError.textContent =
            "Email or Phone Number is required";

        valid = false;

    }


    if (pass === "") {

        passwordError.textContent =
            "Password is required";

        valid = false;

    }


    // Email Validation

    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;


    // Bangladesh Phone Number

    const phonePattern = /^01[3-9]\d{8}$/;


    if (input !== "") {

        if (

            !emailPattern.test(input)

            &&

            !phonePattern.test(input)

        ) {

            loginError.textContent =
                "Enter a valid Email or Phone Number";

            valid = false;

        }

    }


    if (valid) {
    // Remember Me

if (remember.checked) {

    localStorage.setItem(
        "savedLogin",
        loginInput.value
    );

}

else {

    localStorage.removeItem(
        "savedLogin"
    );

}

        // Hide Login Form

loginForm.style.display = "none";

// Show Success Card

successCard.classList.remove("d-none");

// Redirect after 2 seconds

setTimeout(function () {

    window.location.href = "dashboard.html";

}, 500);

    }

});
