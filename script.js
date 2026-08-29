/* =========================================================
   AHK PORTFOLIO
   ABDUL AHAD KHAN
========================================================= */


/* =========================================================
   CUSTOM CURSOR
========================================================= */

const cursor =
    document.querySelector(".cursor");


if (cursor) {

    document.addEventListener(
        "mousemove",
        (event) => {

            cursor.style.left =
                event.clientX + "px";

            cursor.style.top =
                event.clientY + "px";

        }
    );


    const hoverElements =
        document.querySelectorAll(
            "a, button, .expertise-row, .project-card, .profile-image"
        );


    hoverElements.forEach(
        (element) => {

            element.addEventListener(
                "mouseenter",
                () => {

                    cursor.style.width =
                        "28px";

                    cursor.style.height =
                        "28px";

                }
            );


            element.addEventListener(
                "mouseleave",
                () => {

                    cursor.style.width =
                        "9px";

                    cursor.style.height =
                        "9px";

                }
            );

        }
    );

}


/* =========================================================
   SCROLL REVEAL
========================================================= */

const revealElements =
    document.querySelectorAll(
        ".reveal"
    );


const revealObserver =
    new IntersectionObserver(

        (entries) => {

            entries.forEach(
                (entry) => {

                    if (
                        entry.isIntersecting
                    ) {

                        entry.target.classList.add(
                            "show"
                        );

                        revealObserver.unobserve(
                            entry.target
                        );

                    }

                }
            );

        },

        {
            threshold: 0.12
        }

    );


revealElements.forEach(
    (element) => {

        revealObserver.observe(
            element
        );

    }
);


/* =========================================================
   NAVBAR ACTIVE FEEL
========================================================= */

const sections =
    document.querySelectorAll(
        "section[id]"
    );


const navLinks =
    document.querySelectorAll(
        ".nav-links a"
    );


function updateActiveNavigation() {

    let currentSection =
        "";


    sections.forEach(
        (section) => {

            const sectionTop =
                section.offsetTop - 180;

            const sectionHeight =
                section.offsetHeight;


            if (
                window.scrollY >= sectionTop &&
                window.scrollY <
                    sectionTop +
                    sectionHeight
            ) {

                currentSection =
                    section.getAttribute(
                        "id"
                    );

            }

        }
    );


    navLinks.forEach(
        (link) => {

            link.style.color =
                "#666";


            if (
                link.getAttribute(
                    "href"
                ) ===
                "#" +
                currentSection
            ) {

                link.style.color =
                    "#ffffff";

            }

        }
    );

}


window.addEventListener(
    "scroll",
    updateActiveNavigation
);


updateActiveNavigation();


/* =========================================================
   PROJECT IMAGE PARALLAX
========================================================= */

const projectCards =
    document.querySelectorAll(
        ".project-card"
    );


projectCards.forEach(
    (card) => {

        const image =
            card.querySelector(
                ".project-image img"
            );


        if (!image) {
            return;
        }


        card.addEventListener(
            "mousemove",
            (event) => {

                const rect =
                    card.getBoundingClientRect();


                const x =
                    event.clientX -
                    rect.left;


                const y =
                    event.clientY -
                    rect.top;


                const moveX =
                    (
                        x /
                        rect.width -
                        0.5
                    ) * 5;


                const moveY =
                    (
                        y /
                        rect.height -
                        0.5
                    ) * 5;


                image.style.transform =
                    `
                    scale(1.025)
                    translate(
                        ${moveX}px,
                        ${moveY}px
                    )
                    `;

            }
        );


        card.addEventListener(
            "mouseleave",
            () => {

                image.style.transform =
                    "scale(1) translate(0,0)";

            }
        );

    }
);


/* =========================================================
   SMOOTH NAVIGATION
========================================================= */

document.querySelectorAll(
    'a[href^="#"]'
).forEach(
    (link) => {

        link.addEventListener(
            "click",
            (event) => {

                const targetId =
                    link.getAttribute(
                        "href"
                    );


                if (
                    targetId === "#" ||
                    !targetId
                ) {

                    return;

                }


                const target =
                    document.querySelector(
                        targetId
                    );


                if (!target) {

                    return;

                }


                event.preventDefault();


                target.scrollIntoView({

                    behavior:
                        "smooth",

                    block:
                        "start"

                });

            }
        );

    }
);


/* =========================================================
   PROJECT SLIDER
========================================================= */

const projectsTrack =
    document.getElementById(
        "projectsTrack"
    );


const projectsSlider =
    document.getElementById(
        "projectsSlider"
    );


const projectCardsSlider =
    document.querySelectorAll(
        "#projectsTrack .project-card"
    );


const currentProject =
    document.getElementById(
        "currentProject"
    );


let currentProjectIndex =
    0;


const totalProjects =
    projectCardsSlider.length;


/* =========================================================
   UPDATE SLIDER
========================================================= */

function updateProjectSlider(
    direction = "next"
) {

    if (!projectsTrack) {
        return;
    }


    /*
        Keep index inside boundaries.
    */

    if (
        currentProjectIndex < 0
    ) {

        currentProjectIndex =
            0;

    }


    if (
        currentProjectIndex >
        totalProjects - 1
    ) {

        currentProjectIndex =
            totalProjects - 1;

    }


    /*
        Move the complete track.
    */

    projectsTrack.style.transform =
        `translateX(-${currentProjectIndex * 100}%)`;


    /*
        Update counter.
    */

    if (currentProject) {

        currentProject.textContent =
            String(
                currentProjectIndex + 1
            ).padStart(
                2,
                "0"
            );

    }


    /*
        Re-trigger subtle card animation.
    */

    projectCardsSlider.forEach(
        (card, index) => {

            card.classList.remove(
                "slider-active"
            );


            if (
                index ===
                currentProjectIndex
            ) {

                void card.offsetWidth;

                card.classList.add(
                    "slider-active"
                );

            }

        }
    );

}


/* =========================================================
   NEXT / PREVIOUS
========================================================= */

function nextProject() {

    if (
        currentProjectIndex <
        totalProjects - 1
    ) {

        currentProjectIndex++;

        updateProjectSlider(
            "next"
        );

    }

}


function previousProject() {

    if (
        currentProjectIndex >
        0
    ) {

        currentProjectIndex--;

        updateProjectSlider(
            "prev"
        );

    }

}


/* =========================================================
   ARROW BUTTONS
========================================================= */

const projectArrowButtons =
    document.querySelectorAll(
        ".project-arrow"
    );


projectArrowButtons.forEach(
    (button) => {

        button.addEventListener(
            "click",
            (event) => {

                event.preventDefault();

                event.stopPropagation();


                const direction =
                    button.dataset.direction;


                if (
                    direction ===
                    "next"
                ) {

                    nextProject();

                }


                if (
                    direction ===
                    "prev"
                ) {

                    previousProject();

                }

            }
        );

    }
);


/* =========================================================
   KEYBOARD CONTROLS
========================================================= */

document.addEventListener(
    "keydown",
    (event) => {

        /*
            Only control slider when
            Projects section is visible.
        */

        if (
            !projectsSlider
        ) {

            return;

        }


        const rect =
            projectsSlider.getBoundingClientRect();


        const isVisible =
            rect.top <
                window.innerHeight &&
            rect.bottom >
                0;


        if (!isVisible) {

            return;

        }


        if (
            event.key ===
            "ArrowRight"
        ) {

            nextProject();

        }


        if (
            event.key ===
            "ArrowLeft"
        ) {

            previousProject();

        }

    }
);


/* =========================================================
   TOUCH / SWIPE SUPPORT
========================================================= */

let touchStartX =
    0;


let touchEndX =
    0;


if (projectsSlider) {

    projectsSlider.addEventListener(
        "touchstart",
        (event) => {

            touchStartX =
                event.changedTouches[0]
                    .screenX;

        },
        {
            passive: true
        }
    );


    projectsSlider.addEventListener(
        "touchend",
        (event) => {

            touchEndX =
                event.changedTouches[0]
                    .screenX;


            handleSwipe();

        },
        {
            passive: true
        }
    );

}


function handleSwipe() {

    const swipeDistance =
        touchEndX -
        touchStartX;


    /*
        Ignore tiny movements.
    */

    if (
        Math.abs(
            swipeDistance
        ) < 50
    ) {

        return;

    }


    if (
        swipeDistance < 0
    ) {

        nextProject();

    }
    else {

        previousProject();

    }

}


/* =========================================================
   INITIAL SLIDE
========================================================= */

updateProjectSlider();


/* =========================================================
   PAGE LOAD
========================================================= */

window.addEventListener(
    "load",
    () => {

        document.body.classList.add(
            "loaded"
        );

        updateProjectSlider();

    }
);