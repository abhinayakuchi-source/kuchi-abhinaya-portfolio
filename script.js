/**
 * JavaScript for Kuchi Abhinaya - Professional Portfolio Website
 * Handles navigation, mobile menu, project category filtering, form feedback, 
 * smooth scrolling, and dynamic resume PDF generation / print triggers.
 */

document.addEventListener('DOMContentLoaded', () => {

    // 1. Current Year in Footer
    const yearElem = document.getElementById('current-year');
    if (yearElem) {
        yearElem.textContent = new Date().getFullYear();
    }

    // 2. Sticky Navbar Blur Effect on Scroll
    const header = document.getElementById('header');
    const backToTopBtn = document.getElementById('back-to-top');

    window.addEventListener('scroll', () => {
        if (window.scrollY > 40) {
            header.classList.add('scrolled');
        } else {
            header.classList.remove('scrolled');
        }

        // Show/hide Back to Top button
        if (window.scrollY > 400) {
            backToTopBtn.classList.add('visible');
        } else {
            backToTopBtn.classList.remove('visible');
        }
    });

    // 3. Mobile Navigation Menu Toggle
    const navToggle = document.getElementById('nav-toggle');
    const navMenu = document.getElementById('nav-menu');
    const navLinks = document.querySelectorAll('.nav-link');

    if (navToggle && navMenu) {
        navToggle.addEventListener('click', () => {
            navMenu.classList.toggle('active');
        });

        // Close mobile nav when clicking a link
        navLinks.forEach(link => {
            link.addEventListener('click', () => {
                navMenu.classList.remove('active');
            });
        });
    }

    // 4. Back to Top Smooth Scroll
    if (backToTopBtn) {
        backToTopBtn.addEventListener('click', () => {
            window.scrollTo({
                top: 0,
                behavior: 'smooth'
            });
        });
    }

    // 5. Project Filtering by Category
    const filterButtons = document.querySelectorAll('.filter-btn');
    const projectCards = document.querySelectorAll('.project-card');

    filterButtons.forEach(button => {
        button.addEventListener('click', () => {
            // Remove active class from all filter buttons
            filterButtons.forEach(btn => btn.classList.remove('active'));
            // Add active class to clicked button
            button.classList.add('active');

            const selectedFilter = button.getAttribute('data-filter');

            projectCards.forEach(card => {
                const cardCategories = card.getAttribute('data-category') || '';
                
                if (selectedFilter === 'all' || cardCategories.includes(selectedFilter)) {
                    card.classList.remove('hide');
                } else {
                    card.classList.add('hide');
                }
            });
        });
    });

    // 6. Contact Form Submission (Interactive Feedback)
    const contactForm = document.getElementById('contact-form');
    const formStatus = document.getElementById('form-status');

    if (contactForm) {
        contactForm.addEventListener('submit', (e) => {
            e.preventDefault();

            const name = document.getElementById('contact-name').value.trim();
            const email = document.getElementById('contact-email').value.trim();
            const subject = document.getElementById('contact-subject').value.trim();
            const message = document.getElementById('contact-message').value.trim();

            if (name && email && message) {
                formStatus.className = 'form-status success';
                formStatus.textContent = `Thank you, ${name}! Your message has been prepared. Feel free to connect via LinkedIn/GitHub as well.`;
                contactForm.reset();

                setTimeout(() => {
                    formStatus.textContent = '';
                }, 6000);
            }
        });
    }

    // 7. Resume Download & Print Functionality
    const downloadResumeBtn = document.getElementById('download-resume-btn');
    const printResumeBtn = document.getElementById('print-resume-btn');

    // Trigger Print (Which lets user Save as PDF natively with clean formatting)
    if (downloadResumeBtn) {
        downloadResumeBtn.addEventListener('click', () => {
            window.print();
        });
    }

    if (printResumeBtn) {
        printResumeBtn.addEventListener('click', () => {
            window.print();
        });
    }

});
