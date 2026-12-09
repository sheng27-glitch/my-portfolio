// 1. DYNAMIC GREETING
var greeting = document.getElementById("greeting");
var currentHour = new Date().getHours();

if (currentHour < 12) {
    greeting.textContent = "Good morning! Welcome to my portfolio.";
} else if (currentHour < 18) {
    greeting.textContent = "Good afternoon! Welcome to my portfolio.";
} else {
    greeting.textContent = "Good evening! Welcome to my portfolio.";
}


// 2. MOBILE NAVIGATION MENU
var menuToggle = document.getElementById("menuToggle");
var navbar = document.getElementById("navbar");
var navLinks = document.querySelectorAll(".nav-link");

menuToggle.addEventListener("click", function () {
    navbar.classList.toggle("open");

    if (navbar.classList.contains("open")) {
        menuToggle.textContent = "✕";
    } else {
        menuToggle.textContent = "☰";
    }
});

navLinks.forEach(function (link) {
    link.addEventListener("click", function () {
        navbar.classList.remove("open");
        menuToggle.textContent = "☰";
    });
});


// 3. DARK MODE AND LIGHT MODE
var themeToggle = document.getElementById("themeToggle");

themeToggle.addEventListener("click", function () {
    document.body.classList.toggle("light-mode");

    if (document.body.classList.contains("light-mode")) {
        themeToggle.textContent = "☾";
    } else {
        themeToggle.textContent = "☀";
    }
});


// 4. ANIMATED SKILL PROGRESS BARS
var skillBars = document.querySelectorAll(".skill-progress");

var skillObserver = new IntersectionObserver(function (entries) {
    entries.forEach(function (entry) {
        if (entry.isIntersecting) {
            var progress = entry.target.getAttribute("data-progress");
            entry.target.style.width = progress + "%";
        }
    });
}, {
    threshold: 0.3
});

skillBars.forEach(function (bar) {
    skillObserver.observe(bar);
});


// 5. SCROLL REVEAL ANIMATION
var revealElements = document.querySelectorAll(".reveal");

var revealObserver = new IntersectionObserver(function (entries) {
    entries.forEach(function (entry) {
        if (entry.isIntersecting) {
            entry.target.classList.add("show");
            revealObserver.unobserve(entry.target);
        }
    });
}, {
    threshold: 0.12
});

revealElements.forEach(function (element) {
    revealObserver.observe(element);
});


// 6. PROJECT FILTERING
var filterButtons = document.querySelectorAll(".filter-btn");
var projectCards = document.querySelectorAll(".project-card");

filterButtons.forEach(function (button) {
    button.addEventListener("click", function () {

        filterButtons.forEach(function (btn) {
            btn.classList.remove("active");
        });

        button.classList.add("active");

        var selectedFilter = button.getAttribute("data-filter");

        projectCards.forEach(function (card) {
            var projectCategory = card.getAttribute("data-category");

            if (selectedFilter === "all" ||
                selectedFilter === projectCategory) {
                card.classList.remove("hide");
            } else {
                card.classList.add("hide");
            }
        });
    });
});


// 7. CONTACT FORM VALIDATION
var contactForm = document.getElementById("contactForm");
var formMessage = document.getElementById("formMessage");

contactForm.addEventListener("submit", function (event) {
    event.preventDefault();

    var name = document.getElementById("visitorName").value.trim();
    var email = document.getElementById("visitorEmail").value.trim();
    var subject = document.getElementById("messageSubject").value.trim();
    var message = document.getElementById("visitorMessage").value.trim();

    if (name === "" || email === "" || subject === "" || message === "") {
        formMessage.textContent = "Please complete all the fields.";
        return;
    }

    formMessage.textContent =
        "Thank you, " + name + "! Your form has been completed successfully. This is only a demonstration; no message was sent.";

    contactForm.reset();
});


// 8. AUTOMATIC COPYRIGHT YEAR
document.getElementById("currentYear").textContent =
    new Date().getFullYear();


// 9. ACTIVE NAVIGATION LINK WHILE SCROLLING
var sections = document.querySelectorAll("main section");

window.addEventListener("scroll", function () {
    var currentSection = "";

    sections.forEach(function (section) {
        var sectionTop = section.offsetTop - 150;
        var sectionBottom = sectionTop + section.offsetHeight;

        if (window.scrollY >= sectionTop &&
            window.scrollY < sectionBottom) {
            currentSection = section.getAttribute("id");
        }
    });

    navLinks.forEach(function (link) {
        link.classList.remove("active");

        if (link.getAttribute("href") === "#" + currentSection) {
            link.classList.add("active");
        }
    });
});