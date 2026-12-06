
// ======================================
// CAFENA COFFEE WEBSITE JAVASCRIPT
// ======================================

document.addEventListener("DOMContentLoaded", function () {

    // 1. MOBILE NAVIGATION MENU
    const menuButton = document.querySelector(".navbar-toggler");
    const navigation = document.querySelector("#navbarNav");
    const closeButton = document.querySelector(".btn-close");

    if (menuButton && navigation) {
        menuButton.addEventListener("click", function () {
            if (navigation.open) {
                navigation.close();
            } else {
                navigation.showModal();
            }
        });
    }

    if (closeButton && navigation) {
        closeButton.addEventListener("click", function () {
            navigation.close();
        });
    }

    // Close menu after clicking a navigation link
    document.querySelectorAll("#navbarNav .nav-link").forEach(function (link) {
        link.addEventListener("click", function () {
            if (navigation && navigation.open) {
                navigation.close();
            }
        });
    });

    // 2. SMOOTH SCROLLING
    document.querySelectorAll('a[href^="#"]').forEach(function (link) {
        link.addEventListener("click", function (event) {
            const targetId = this.getAttribute("href");

            if (!targetId || targetId === "#") return;

            const target = document.getElementById(
                decodeURIComponent(targetId.substring(1))
            );

            if (target) {
                event.preventDefault();

                target.scrollIntoView({
                    behavior: "smooth",
                    block: "start"
                });
            }
        });
    });

    // 3. MENU CATEGORY FILTERING
    const categoryButtons = document.querySelectorAll(
        ".menu-categories a"
    );

    const menuSections = ["coffee", "tea", "breakfast", "snacks"]
        .map(function (id) {
            return document.getElementById(id);
        })
        .filter(Boolean);

    categoryButtons.forEach(function (button) {

        button.addEventListener("click", function (event) {
            event.preventDefault();

            const category = this.getAttribute("href").substring(1);

            menuSections.forEach(function (heading) {
                const show = heading.id === category;

                heading.hidden = !show;

                let next = heading.nextElementSibling;

                while (next && next.classList.contains("menu-container")) {
                    next.hidden = !show;
                    next = next.nextElementSibling;
                }
            });

            categoryButtons.forEach(function (item) {
                item.classList.remove("active");
            });

            this.classList.add("active");

            const selectedHeading = document.getElementById(category);

            if (selectedHeading) {
                selectedHeading.scrollIntoView({
                    behavior: "smooth",
                    block: "start"
                });
            }
        });
    });

    // 4. INTERACTIVE MENU CARDS
    const menuCards = document.querySelectorAll(".menu-card");

    menuCards.forEach(function (card) {

        card.addEventListener("mouseenter", function () {
            this.style.transform = "translateY(-5px)";
        });

        card.addEventListener("mouseleave", function () {
            this.style.transform = "translateY(0)";
        });
    });

    // 5. WELCOME MESSAGE
    if (!sessionStorage.getItem("cafenaVisited")) {

        const welcomeMessage = document.createElement("div");

        welcomeMessage.className = "welcome-message";
        welcomeMessage.textContent =
            "Welcome to Cafena Coffee! Enjoy our delicious coffee and meals.";

        welcomeMessage.style.cssText = `
            position: fixed;
            top: 20px;
            right: 20px;
            background: #5c351e;
            color: white;
            padding: 15px 20px;
            border-radius: 8px;
            z-index: 9999;
            max-width: 320px;
        `;

        document.body.appendChild(welcomeMessage);

        sessionStorage.setItem("cafenaVisited", "yes");

        setTimeout(function () {
            welcomeMessage.remove();
        }, 5000);
    }

    // 6. BACK TO TOP BUTTON
    const topButton = document.createElement("button");

    topButton.innerHTML = "↑";
    topButton.setAttribute("aria-label", "Back to top");

    topButton.style.cssText = `
        position: fixed;
        bottom: 25px;
        right: 25px;
        width: 45px;
        height: 45px;
        border: none;
        border-radius: 50%;
        background: #5c351e;
        color: white;
        font-size: 25px;
        cursor: pointer;
        display: none;
        z-index: 1000;
    `;

    document.body.appendChild(topButton);

    window.addEventListener("scroll", function () {
        topButton.style.display =
            window.scrollY > 300 ? "block" : "none";
    });

    topButton.addEventListener("click", function () {
        window.scrollTo({
            top: 0,
            behavior: "smooth"
        });
    });

        // Create a message area
        const message = document.createElement("p");

        message.id = "formMessage";
        message.setAttribute("role", "status");
        message.setAttribute("aria-live", "polite");

        contactForm.appendChild(message);

        // Handle form submission
        contactForm.addEventListener("submit", function (event) {

            event.preventDefault();

            // Get user information
            const name = document.getElementById("name").value.trim();
            const email = document.getElementById("email").value.trim();
            const userMessage = document.getElementById("message").value.trim();

            // Validate the form
            if (!name || !email || !userMessage) {
                message.textContent = "Please fill in all fields.";
                return;
            }

            // Display success message
            message.textContent =
                "Thank you, " + name +
                "! Your message has been received in this demo.";

            // Clear the form
            contactForm.reset();

        });
    }

});


    // 7. AUTOMATIC COPYRIGHT YEAR
    const footerText = document.querySelector(".footer-bottom p");

    if (footerText) {
        footerText.innerHTML =
            "&copy; " + new Date().getFullYear() +
            " CAFENA COFFEE. All Rights Reserved.";
    }

});
