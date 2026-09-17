// SIDEBAR
function toggleSidebar() {

    const sidebar = document.getElementById("sidebar");

    if (sidebar) {
        sidebar.classList.toggle("active");
    }
}


/* ================================
   SIT AI LOGIN GATE
   ================================ */

document.addEventListener("click", function (event) {

    const link = event.target.closest('a[href="sitai.html"]');

    if (!link) {
        return;
    }

    const loggedIn =
        localStorage.getItem("sitaiLoggedIn") === "true";


    if (!loggedIn) {

        event.preventDefault();

        window.location.href = "sitai-auth.html";

        return;
    }

});