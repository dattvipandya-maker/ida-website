
/* ==========================================
   IDA - INDIAN DIGITAL ADS
   COMPLETE WEBSITE INTERACTIONS
========================================== */


/* 1. PREMIUM PAGE LOADER */

window.addEventListener("load", function () {

    const pageLoader = document.getElementById("pageLoader");

    if (pageLoader) {

        pageLoader.classList.add("hide");

        setTimeout(function () {
            pageLoader.remove();
        }, 800);

    }

});


/* 2. MOBILE NAVIGATION */

const menuToggle = document.getElementById("menuToggle");
const navMenu = document.getElementById("navMenu");

const navLinks = document.querySelectorAll(
    ".nav-link, .nav-cta"
);

if (menuToggle && navMenu) {

    menuToggle.addEventListener("click", function () {

        navMenu.classList.toggle("active");
        menuToggle.classList.toggle("active");

        const isOpen = navMenu.classList.contains("active");

        menuToggle.setAttribute("aria-expanded", isOpen);

    });


    navLinks.forEach(function (link) {

        link.addEventListener("click", function () {

            navMenu.classList.remove("active");
            menuToggle.classList.remove("active");

            menuToggle.setAttribute("aria-expanded", "false");

        });

    });


    document.addEventListener("keydown", function (event) {

        if (event.key === "Escape") {

            navMenu.classList.remove("active");
            menuToggle.classList.remove("active");

            menuToggle.setAttribute("aria-expanded", "false");

        }

    });

}


/* 3. NAVBAR SCROLL EFFECT */

const navbar = document.querySelector(".navbar");

window.addEventListener("scroll", function () {

    if (navbar) {

        navbar.classList.toggle(
            "scrolled",
            window.scrollY > 30
        );

    }

}, { passive: true });


/* 4. ADVANCED SCROLL REVEAL */

const revealElements = document.querySelectorAll(".reveal");

const prefersReducedMotion = window.matchMedia(
    "(prefers-reduced-motion: reduce)"
).matches;


if ("IntersectionObserver" in window && !prefersReducedMotion) {

    const revealObserver = new IntersectionObserver(

        function (entries, observer) {

            entries.forEach(function (entry) {

                if (entry.isIntersecting) {

                    entry.target.classList.add("visible");

                    observer.unobserve(entry.target);

                }

            });

        },

        {
            threshold: 0.12,
            rootMargin: "0px 0px -35px 0px"
        }

    );


    revealElements.forEach(function (element) {

        revealObserver.observe(element);

    });

} else {

    revealElements.forEach(function (element) {

        element.classList.add("visible");

    });

}


/* 5. ACTIVE NAVIGATION LINK */

const pageSections = document.querySelectorAll(
    "main section[id]"
);

if ("IntersectionObserver" in window) {

    const sectionObserver = new IntersectionObserver(

        function (entries) {

            entries.forEach(function (entry) {

                if (entry.isIntersecting) {

                    const currentId = entry.target.id;

                    navLinks.forEach(function (link) {

                        const linkTarget =
                            link.getAttribute("href");

                        if (linkTarget === "#" + currentId) {

                            link.classList.add("active");

                        } else if (
                            link.classList.contains("nav-link")
                        ) {

                            link.classList.remove("active");

                        }

                    });

                }

            });

        },

        {
            rootMargin: "-25% 0px -65% 0px"
        }

    );


    pageSections.forEach(function (section) {

        sectionObserver.observe(section);

    });

}


/* 6. CONTACT FORM */

const contactForm = document.getElementById("contactForm");
const formStatus = document.getElementById("formStatus");

if (contactForm) {

    contactForm.addEventListener("submit", function (event) {

        event.preventDefault();

        if (!contactForm.reportValidity()) {
            return;
        }

        const formData = new FormData(contactForm);

        const name = formData.get("name").trim();
        const email = formData.get("email").trim();
        const phone = formData.get("phone").trim();
        const service = formData.get("service");
        const budget = formData.get("budget") || "Not specified";
        const message = formData.get("message").trim();


        const subject = "New Project Enquiry - IDA";

        const emailBody = `
Hello IDA Team,

I would like to enquire about your services.

PROJECT ENQUIRY DETAILS

Name: ${name}
Email: ${email}
Phone: ${phone}
Service Required: ${service}
Estimated Budget: ${budget}

PROJECT REQUIREMENTS:

${message}

Regards,
${name}
        `;


        const mailtoLink =
            "mailto:bhavin@bizbuddy.co.in" +
            "?subject=" + encodeURIComponent(subject) +
            "&body=" + encodeURIComponent(emailBody);


        if (formStatus) {

            formStatus.textContent =
                "Opening your email application. Please send the prepared enquiry to complete your request.";

        }


        window.location.href = mailtoLink;

    });

}


/* 7. DYNAMIC FOOTER YEAR */

const currentYear = document.getElementById("currentYear");

if (currentYear) {

    currentYear.textContent = new Date().getFullYear();

}


/* 8. CONSOLE MESSAGE */

console.log("IDA Website Loaded Successfully.");
console.log("Advanced animations activated.");
console.log("Welcome to Indian Digital Ads!");
