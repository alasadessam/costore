// Dark Mode
function toggleDarkMode() {
    document.body.classList.toggle("dark");
    localStorage.setItem("darkMode", document.body.classList.contains("dark"));
}

document.addEventListener("DOMContentLoaded", () => {
    if (localStorage.getItem("darkMode") === "true") {
        document.body.classList.add("dark");
    }
});

// Mobile Menu
function toggleMenu() {
    const menu = document.getElementById("mobileMenu");
    menu.classList.toggle("open");

    if (menu.classList.contains("open")) {
        menu.style.display = "flex";
    } else {
        menu.style.display = "none";
    }
}
