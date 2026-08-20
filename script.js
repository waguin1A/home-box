// HEADER AO ROLAR

const header = document.getElementById("header");

window.addEventListener("scroll", () => {

    if (window.scrollY > 50) {
        header.classList.add("scrolled");
    } else {
        header.classList.remove("scrolled");
    }

});


// MENU MOBILE

const mobileMenu = document.getElementById("mobileMenu");
const menu = document.querySelector(".menu");

mobileMenu.addEventListener("click", () => {

    menu.classList.toggle("active");

});


// FECHAR MENU AO CLICAR

document.querySelectorAll(".menu a").forEach(link => {

    link.addEventListener("click", () => {
        menu.classList.remove("active");
    });

});


// ANIMAÇÃO DE ENTRADA

const observer = new IntersectionObserver(
    entries => {

        entries.forEach(entry => {

            if (entry.isIntersecting) {
                entry.target.classList.add("show");
            }

        });

    },
    {
        threshold: 0.12
    }
);


document
    .querySelectorAll(
        ".service-card, .project, .about-text, .about-images, .process-card"
    )
    .forEach(element => {

        element.classList.add("reveal");

        observer.observe(element);

    });