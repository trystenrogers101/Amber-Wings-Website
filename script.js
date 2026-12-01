
// Wait until the webpage has loaded
document.addEventListener("DOMContentLoaded", function () {

    // Find the theme toggle button
    const themeButton = document.getElementById("theme-toggle");

    // Check whether a theme was previously selected
    let savedTheme = localStorage.getItem("amberWingsTheme");

    // Apply the saved theme
    if (savedTheme === "dark") {
        document.body.classList.add("dark-mode");
        themeButton.textContent = "☀️ Light Mode";
    } else {
        document.body.classList.remove("dark-mode");
        themeButton.textContent = "🌙 Dark Mode";
    }

    // Change the theme when the button is clicked
    themeButton.addEventListener("click", function () {

        document.body.classList.toggle("dark-mode");

        // Determine which theme is currently active
        if (document.body.classList.contains("dark-mode")) {

            localStorage.setItem("amberWingsTheme", "dark");
            themeButton.textContent = "☀️ Light Mode";

        } else {

            localStorage.setItem("amberWingsTheme", "light");
            themeButton.textContent = "🌙 Dark Mode";

        }

    });

});
