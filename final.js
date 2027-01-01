
const menuBtn = document.getElementById("menu-btn");
const navLinks = document.getElementById("nav-links");
const menuBtnIcon = menuBtn.querySelector("i");

// Mobile Menu
menuBtn.addEventListener("click", () => {
    navLinks.classList.toggle("open");

    const isOpen = navLinks.classList.contains("open");

    menuBtnIcon.setAttribute(
        "class",
        isOpen ? "ri-close-line" : "ri-menu-line"
    );
});

// Close Menu
navLinks.addEventListener("click", () => {
    navLinks.classList.remove("open");
    menuBtnIcon.setAttribute("class", "ri-menu-line");
});

// Scroll Reveal
const scrollRevealOption = {
    distance: "50px",
    origin: "bottom",
    duration: 1000,
};

ScrollReveal().reveal(".header__image img", {
    ...scrollRevealOption,
    origin: "right",
});

ScrollReveal().reveal(".header__content h2", {
    ...scrollRevealOption,
    origin: "bottom",
});

ScrollReveal().reveal(".header__content h1", {
    ...scrollRevealOption,
    delay: 300,
});

ScrollReveal().reveal(
    ".header__content .section__description",
    {
        ...scrollRevealOption,
        delay: 500,
    }
);

ScrollReveal().reveal(".header__form form", {
    ...scrollRevealOption,
    delay: 700,
});

ScrollReveal().reveal(".about__card", {
    ...scrollRevealOption,
    interval: 500,
});

// Car Deals Tabs
const tabs = document.querySelector(".deals__tabs");

tabs.addEventListener("click", (e) => {

    const clickedTab = e.target.closest("button");

    if (!clickedTab) return;

    const tabContents = document.querySelectorAll(
        ".deals__container .tab__content"
    );

    // Activate selected button
    Array.from(tabs.children).forEach(item => {
        item.classList.remove("active");
    });

    clickedTab.classList.add("active");

    // Show selected content
    tabContents.forEach(item => {
        if (item.id === clickedTab.dataset.id) {
            item.classList.add("active");
        } else {
            item.classList.remove("active");
        }
    });

});

ScrollReveal().reveal(".subscribe__image img",{
    ...scrollRevealOption,
    origin: "right",
});

ScrollReveal().reveal(".subscribe__content .section__header",{
    ...scrollRevealOption,
    delay: 500,
});

ScrollReveal().reveal(".subscribe__content .section__description",{
    ...scrollRevealOption,
    delay: 1000,
});

ScrollReveal().reveal(".subscribe__content form",{
    ...scrollRevealOption,
    delay: 1500,
});


const swiper = new Swiper(".swiper", {

    slidesPerView: 1,

    spaceBetween: 20,

    loop: true,

    breakpoints: {
        540: {
            slidesPerView: 2,
        },

        768: {
            slidesPerView: 3,
        },
    },

});
