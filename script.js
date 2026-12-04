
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



/* =====================================
   ONE ITEM AT A TIME PRODUCT GALLERY
===================================== */

document.querySelectorAll(".gallery-wrapper").forEach(gallery => {

    const productGallery =
        gallery.querySelector(".product-gallery");

    const leftButton =
        gallery.querySelector(".scroll-button.left");

    const rightButton =
        gallery.querySelector(".scroll-button.right");

    const products =
        productGallery.querySelectorAll(".product-card");

    let currentIndex = 0;

    // Update arrow buttons
    function updateButtons() {

        leftButton.disabled = currentIndex === 0;

        rightButton.disabled =
            currentIndex === products.length - 1;

    }

    // Display selected product
    function showProduct(index) {

        if (index < 0 || index >= products.length) {
            return;
        }

        currentIndex = index;

        products[currentIndex].scrollIntoView({
            behavior: "smooth",
            block: "nearest",
            inline: "start"
        });

        updateButtons();

    }

    // Previous product
    leftButton.addEventListener("click", () => {

        showProduct(currentIndex - 1);

    });

    // Next product
    rightButton.addEventListener("click", () => {

        showProduct(currentIndex + 1);

    });

    // Allow customers to swipe on phones
    productGallery.addEventListener("scroll", () => {

        const galleryPosition = productGallery.scrollLeft;

        let closestIndex = 0;
        let smallestDistance = Infinity;

        products.forEach((product, index) => {

            const distance = Math.abs(
                product.offsetLeft -
                productGallery.offsetLeft -
                galleryPosition
            );

            if (distance < smallestDistance) {
                smallestDistance = distance;
                closestIndex = index;
            }

        });

        currentIndex = closestIndex;

        updateButtons();

    });

    // Set initial arrow states
    updateButtons();

});
