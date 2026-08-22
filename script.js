/* =========================================================
   AHK PORTFOLIO
   JAVASCRIPT
========================================================= */


/* =========================================================
   CUSTOM CURSOR
========================================================= */

const cursor = document.querySelector(".cursor");

if (cursor) {

    document.addEventListener("mousemove", (event) => {

        cursor.style.left = event.clientX + "px";

        cursor.style.top = event.clientY + "px";

    });


    const hoverElements = document.querySelectorAll(
        "a, button, .expertise-row, .project-card, .profile-image"
    );


    hoverElements.forEach((element) => {

        element.addEventListener("mouseenter", () => {

            cursor.style.width = "28px";

            cursor.style.height = "28px";

        });


        element.addEventListener("mouseleave", () => {

            cursor.style.width = "9px";

            cursor.style.height = "9px";

        });

    });

}


/* =========================================================
   SCROLL REVEAL
========================================================= */

const revealElements =
    document.querySelectorAll(".reveal");


const revealObserver =
    new IntersectionObserver(

        (entries) => {

            entries.forEach((entry) => {

                if (entry.isIntersecting) {

                    entry.target.classList.add("show");

                    revealObserver.unobserve(
                        entry.target
                    );

                }

            });

        },

        {
            threshold: 0.12
        }

    );


revealElements.forEach((element) => {

    revealObserver.observe(element);

});


/* =========================================================
   NAVBAR ACTIVE FEEL
========================================================= */

const sections =
    document.querySelectorAll("section[id]");

const navLinks =
    document.querySelectorAll(".nav-links a");


window.addEventListener("scroll", () => {

    let currentSection = "";

    sections.forEach((section) => {

        const sectionTop =
            section.offsetTop - 150;

        const sectionHeight =
            section.offsetHeight;

        if (
            window.scrollY >= sectionTop &&
            window.scrollY <
            sectionTop + sectionHeight
        ) {

            currentSection =
                section.getAttribute("id");

        }

    });


    navLinks.forEach((link) => {

        link.style.color = "#666";


        if (
            link.getAttribute("href") ===
            "#" + currentSection
        ) {

            link.style.color = "#ffffff";

        }

    });

});


/* =========================================================
   PROJECT IMAGE PARALLAX
========================================================= */

const projectCards =
    document.querySelectorAll(".project-card");


projectCards.forEach((card) => {

    const image =
        card.querySelector(".project-image img");


    if (!image) return;


    card.addEventListener("mousemove", (event) => {

        const rect =
            card.getBoundingClientRect();


        const x =
            event.clientX - rect.left;


        const y =
            event.clientY - rect.top;


        const moveX =
            (x / rect.width - 0.5) * 8;


        const moveY =
            (y / rect.height - 0.5) * 8;


        image.style.transform =
            `scale(1.035)
             translate(${moveX}px, ${moveY}px)`;

    });


    card.addEventListener("mouseleave", () => {

        image.style.transform =
            "scale(1) translate(0,0)";

    });

});


/* =========================================================
   SMOOTH NAVIGATION
========================================================= */

document.querySelectorAll(
    'a[href^="#"]'
).forEach((link) => {

    link.addEventListener("click", (event) => {

        const targetId =
            link.getAttribute("href");


        if (
            targetId === "#" ||
            !targetId
        ) {

            return;

        }


        const target =
            document.querySelector(targetId);


        if (!target) return;


        event.preventDefault();


        target.scrollIntoView({
            behavior: "smooth",
            block: "start"
        });

    });

});


/* =========================================================
   PAGE LOAD
========================================================= */

window.addEventListener("load", () => {

    document.body.classList.add("loaded");

});