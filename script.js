//SELECT STATEMENTS
const menuToggle = document.getElementById("menuToggle")
const navLinks = document.getElementById("navLink")
const navigationItems = document.querySelectorAll(".nav-links a")

// MOBILE NAVIGATION

menuToggle.addEventListener("click", () => {
    const isOpen = navLinks.classList.toggle("show")

    menuToggle.setAttribute("aria-expanded", isOpen)

    menuToggle.textContent = isOpen ? "x" : "≣"
})

// CLOSE MENU AFTER CLICKING A LINK
navigationItems.forEach((link) => {
    link.addEventListener("click", () => {
        navLinks.classList.remove("show")
        menuToggle.setAttribute("aria-expanded", "false")

        menuToggle.textContent = "≣"
    })
});

//ACTIVE NAVIGATION
const sections = document.querySelectorAll("section[id]")

function updateActiveLink() {
    let currentSection = "home"
    sections.forEach((section) => {
        const sectionTop = section.offsetTop - 130
        const sectionBottom = sectionTop + section.offsetHeight

        if (window.scrollY >= sectionTop && window.scrollY < sectionBottom) {
            currentSection = section.id
        }
    })

    navigationItems.forEach((link) => {
        link.classList.remove("active")

        if (link.getAttribute("href") === "#" + currentSection) {
            link.classList.add("active")
        }
    })
}

window.addEventListener("scroll", updateActiveLink)

//UPDATE FOOTER YEAR
document.getElementById("year").textContent = new Date().getFullYear()

//INITIALIZE NAVIGATION

updateActiveLink