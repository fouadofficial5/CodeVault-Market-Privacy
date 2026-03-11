// ==============================
// AUTO YEAR (FOOTER)
// ==============================

const yearElement = document.getElementById("year");

if (yearElement) {
    yearElement.textContent = new Date().getFullYear();
}



// ==============================
// SMOOTH SCROLL NAVIGATION
// ==============================

document.querySelectorAll('a[href^="#"]').forEach(anchor => {

    anchor.addEventListener("click", function (e) {

        const targetId = this.getAttribute("href");

        if (targetId === "#") return;

        const target = document.querySelector(targetId);

        if (target) {

            e.preventDefault();

            target.scrollIntoView({
                behavior: "smooth",
                block: "start"
            });
        }
    });
});



// ==============================
// TOPBAR SHADOW ON SCROLL
// ==============================

const topbar = document.querySelector(".topbar");

window.addEventListener("scroll", () => {

    if (window.scrollY > 20) {
        topbar.style.boxShadow = "0 4px 20px rgba(0,0,0,0.4)";
    } else {
        topbar.style.boxShadow = "none";
    }

});



// ==============================
// REVEAL ON SCROLL
// ==============================

const revealElements = document.querySelectorAll(
    ".card, .feature-card, .support-card, .hero-card"
);

const revealObserver = new IntersectionObserver((entries) => {

    entries.forEach(entry => {

        if (entry.isIntersecting) {

            entry.target.style.opacity = "1";
            entry.target.style.transform = "translateY(0px)";

        }

    });

}, {
    threshold: 0.15
});



revealElements.forEach(el => {

    el.style.opacity = "0";
    el.style.transform = "translateY(40px)";
    el.style.transition = "all 0.7s ease";

    revealObserver.observe(el);

});



// ==============================
// BUTTON HOVER EFFECT
// ==============================

document.querySelectorAll(".btn").forEach(btn => {

    btn.addEventListener("mouseenter", () => {
        btn.style.transform = "scale(1.03)";
    });

    btn.addEventListener("mouseleave", () => {
        btn.style.transform = "scale(1)";
    });

});



// ==============================
// SECURITY NOTE (OPTIONAL)
// Prevent console tampering message
// ==============================

console.log(
"%cCodeVault Market",
"font-size:20px;color:#00e5ff;font-weight:bold"
);

console.log(
"%cOfficial Application Page",
"color:#9ca3af;font-size:12px"
);
