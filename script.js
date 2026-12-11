document.addEventListener("DOMContentLoaded", () => {
    // Current year
    const yearElem = document.getElementById("current-year");
    if (yearElem) {
        yearElem.textContent = new Date().getFullYear();
    }

    // Navbar and back-to-top elements
    const header = document.getElementById("header");
    const backToTopBtn = document.getElementById("back-to-top");

    // Scroll effects
    function handleScroll() {
        if (header) {
            header.classList.toggle("scrolled", window.scrollY > 40);
        }

        if (backToTopBtn) {
            backToTopBtn.classList.toggle("visible", window.scrollY > 400);
        }
    }

    window.addEventListener("scroll", handleScroll);
    handleScroll();

    // Mobile navigation
    const navToggle = document.getElementById("nav-toggle");
    const navMenu = document.getElementById("nav-menu");
    const navLinks = document.querySelectorAll(".nav-link");

    if (navToggle && navMenu) {
        navToggle.setAttribute("aria-expanded", "false");

        navToggle.addEventListener("click", () => {
            const isOpen = navMenu.classList.toggle("active");
            navToggle.setAttribute("aria-expanded", String(isOpen));
        });

        navLinks.forEach(link => {
            link.addEventListener("click", () => {
                navMenu.classList.remove("active");
                navToggle.setAttribute("aria-expanded", "false");
            });
        });

        document.addEventListener("click", event => {
            if (
                navMenu.classList.contains("active") &&
                !navMenu.contains(event.target) &&
                !navToggle.contains(event.target)
            ) {
                navMenu.classList.remove("active");
                navToggle.setAttribute("aria-expanded", "false");
            }
        });
    }

    // Back to top
    if (backToTopBtn) {
        backToTopBtn.addEventListener("click", () => {
            window.scrollTo({ top: 0, behavior: "smooth" });
        });
    }

    // Project category filtering
    const filterButtons = document.querySelectorAll(".filter-btn");
    const projectCards = document.querySelectorAll(".project-card");

    filterButtons.forEach(button => {
        button.addEventListener("click", () => {
            filterButtons.forEach(btn => {
                btn.classList.remove("active");
                btn.setAttribute("aria-pressed", "false");
            });

            button.classList.add("active");
            button.setAttribute("aria-pressed", "true");

            const selectedFilter = button.dataset.filter;

            projectCards.forEach(card => {
                const categories = (card.dataset.category || "").split(/\s+/);
                const shouldShow =
                    selectedFilter === "all" ||
                    categories.includes(selectedFilter);

                card.classList.toggle("hide", !shouldShow);
            });
        });
    });

    // Contact form - FormSubmit AJAX
    const contactForm = document.getElementById("contact-form");
    const formStatus = document.getElementById("form-status");

    if (contactForm && formStatus) {
        contactForm.addEventListener("submit", async event => {
            event.preventDefault();

            if (!contactForm.reportValidity()) return;

            const submitButton = contactForm.querySelector(
                'button[type="submit"]'
            );

            const originalButtonHTML = submitButton
                ? submitButton.innerHTML
                : "";

            const formData = new FormData(contactForm);

            const payload = {
                name: formData.get("name"),
                email: formData.get("email"),
                subject: formData.get("subject"),
                message: formData.get("message"),
                _subject: `Portfolio Contact: ${formData.get("subject")}`,
                _template: "table"
            };

            formStatus.className = "form-status";
            formStatus.textContent = "Sending your message...";

            if (submitButton) {
                submitButton.disabled = true;
                submitButton.textContent = "Sending...";
            }

            try {
                const response = await fetch(
                    "https://formsubmit.co/ajax/abhinayakuchi@gmail.com",
                    {
                        method: "POST",
                        headers: {
                            "Content-Type": "application/json",
                            "Accept": "application/json"
                        },
                        body: JSON.stringify(payload)
                    }
                );

                const result = await response.json();

                if (!response.ok || result.success === false) {
                    throw new Error(result.message || "Unable to send message.");
                }

                formStatus.className = "form-status success";
                formStatus.textContent =
                    "Thank you! Your message has been sent successfully.";

                contactForm.reset();
            } catch (error) {
                console.error("Contact form error:", error);

                formStatus.className = "form-status error";
                formStatus.textContent =
                    "Sorry, your message could not be sent. Please try again or email abhinayakuchi@gmail.com directly.";
            } finally {
                if (submitButton) {
                    submitButton.disabled = false;
                    submitButton.innerHTML = originalButtonHTML;
                }
            }
        });
    }

    // Resume print / save as PDF
    const downloadResumeBtn = document.getElementById("download-resume-btn");
    const printResumeBtn = document.getElementById("print-resume-btn");

    function printResume() {
        window.print();
    }

    if (downloadResumeBtn) {
        downloadResumeBtn.addEventListener("click", printResume);
    }

    if (printResumeBtn) {
        printResumeBtn.addEventListener("click", printResume);
    }
});
