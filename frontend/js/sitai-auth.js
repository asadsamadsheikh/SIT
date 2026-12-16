/* =========================================
   SIT AI LOGIN / REGISTER
   Frontend-only development authentication
   ========================================= */

const AUTH_KEY = "sitaiLoggedIn";
const USER_KEY = "sitaiUser";


/* ================================
   PAGE START
   ================================ */

window.addEventListener("DOMContentLoaded", () => {

    /*
     * If the user is already logged in,
     * send them directly to SIT AI.
     */
    if (localStorage.getItem(AUTH_KEY) === "true") {
        window.location.replace("sitai.html");
    }

    showLogin();
});


/* ================================
   SHOW LOGIN
   ================================ */

function showLogin() {

    document.getElementById("loginForm")
        .classList.remove("hidden");

    document.getElementById("registerForm")
        .classList.add("hidden");

    document.getElementById("loginTab")
        .classList.add("active");

    document.getElementById("registerTab")
        .classList.remove("active");

    clearMessages();
}


/* ================================
   SHOW REGISTER
   ================================ */

function showRegister() {

    document.getElementById("registerForm")
        .classList.remove("hidden");

    document.getElementById("loginForm")
        .classList.add("hidden");

    document.getElementById("registerTab")
        .classList.add("active");

    document.getElementById("loginTab")
        .classList.remove("active");

    clearMessages();
}


/* ================================
   CLEAR MESSAGES
   ================================ */

function clearMessages() {

    document.getElementById("loginMessage").textContent = "";
    document.getElementById("registerMessage").textContent = "";
}


/* ================================
   REGISTER
   ================================ */

document.getElementById("registerForm")
    .addEventListener("submit", function (event) {

        event.preventDefault();

        const name = document
            .getElementById("registerName")
            .value
            .trim();

        const email = document
            .getElementById("registerEmail")
            .value
            .trim()
            .toLowerCase();

        const password = document
            .getElementById("registerPassword")
            .value;

        const confirmPassword = document
            .getElementById("registerConfirmPassword")
            .value;

        const message = document
            .getElementById("registerMessage");


        /* CHECK PASSWORD LENGTH */

        if (password.length < 6) {

            message.textContent =
                "Password must contain at least 6 characters.";

            return;
        }


        /* CHECK PASSWORD MATCH */

        if (password !== confirmPassword) {

            message.textContent =
                "Passwords do not match.";

            return;
        }


        /*
         * Development-only storage.
         *
         * This stores the user in browser localStorage.
         * Later, we will replace this with real backend
         * authentication and a database.
         */

        const user = {

            name: name,

            email: email,

            password: password

        };


        localStorage.setItem(
            USER_KEY,
            JSON.stringify(user)
        );


        /* MARK USER AS LOGGED IN */

        localStorage.setItem(
            AUTH_KEY,
            "true"
        );


        /* GO TO SIT AI */

        window.location.replace("sitai.html");

    });


/* ================================
   LOGIN
   ================================ */

document.getElementById("loginForm")
    .addEventListener("submit", function (event) {

        event.preventDefault();


        const email = document
            .getElementById("loginEmail")
            .value
            .trim()
            .toLowerCase();


        const password = document
            .getElementById("loginPassword")
            .value;


        const message = document
            .getElementById("loginMessage");


        /* GET SAVED USER */

        const savedUser =
            localStorage.getItem(USER_KEY);


        /* NO ACCOUNT FOUND */

        if (!savedUser) {

            message.textContent =
                "No account found. Please register first.";

            return;
        }


        /* CONVERT SAVED JSON TO OBJECT */

        const user =
            JSON.parse(savedUser);


        /* CHECK EMAIL AND PASSWORD */

        if (
            user.email === email &&
            user.password === password
        ) {

            /* MARK USER AS LOGGED IN */

            localStorage.setItem(
                AUTH_KEY,
                "true"
            );


            /* GO TO SIT AI */

            window.location.replace(
                "sitai.html"
            );

        } else {

            message.textContent =
                "Incorrect email or password.";

        }

    });