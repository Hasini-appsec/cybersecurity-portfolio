// Website JavaScript

document.addEventListener("DOMContentLoaded", function () {

    // Welcome message

    console.log("Welcome to the Website!");

    // Navigation menu

    const menuButton = document.querySelector(".menu-button");

    const navigation = document.querySelector("nav");

    if (menuButton && navigation) {

        menuButton.addEventListener("click", function () {

            navigation.classList.toggle("active");

        });

    }

    // Smooth scrolling

    document.querySelectorAll('a[href^="#"]').forEach(function (link) {

        link.addEventListener("click", function (event) {

            const target = document.querySelector(link.getAttribute("href"));

            if (target) {

                event.preventDefault();

                target.scrollIntoView({

                    behavior: "smooth"

                });

            }

        });

    });

    // Contact form

    const contactForm = document.querySelector("form");

    if (contactForm) {

        contactForm.addEventListener("submit", function (event) {

            event.preventDefault();

            alert("Thank you! Your message has been submitted.");

            contactForm.reset();

        });

    }

});
