/* ========== LOAD ========== */
window.addEventListener("load", () => {
    document.body.classList.add("loaded");
    highlightJavaCode();
});

/* ========== JAVA SYNTAX HIGHLIGHTER ========== */
function highlightJavaCode() {
    const el = document.querySelector(".code-window code");
    if (!el) return;

    let code = el.textContent
        .replace(/&/g, "&amp;")
        .replace(/</g, "&lt;")
        .replace(/>/g, "&gt;");

    const strings = [];
    code = code.replace(/"([^"\\]|\\.)*"/g, m => {
        strings.push(m);
        return `__STR_${strings.length - 1}__`;
    });

    code = code.replace(/\b(public|class|private|void|new|return)\b/g, '<span class="keyword">$1</span>');
    code = code.replace(/\b(String|Developer|System|out)\b/g, '<span class="type">$1</span>');
    code = code.replace(/\b(\w+)(?=\()/g, '<span class="method">$1</span>');

    strings.forEach((s, i) => {
        code = code.replace(`__STR_${i}__`, `<span class="string">${s}</span>`);
    });

    el.innerHTML = code;
}

/* ========== MOBILE MENU ========== */
const menuToggle = document.querySelector(".menu-toggle");
const navMenu = document.querySelector(".nav-menu");

if (menuToggle && navMenu) {
    menuToggle.addEventListener("click", () => {
        navMenu.classList.toggle("show-menu");
        menuToggle.innerHTML = navMenu.classList.contains("show-menu")
            ? "<i class='bx bx-x'></i>"
            : "<i class='bx bx-menu'></i>";
    });

    document.querySelectorAll(".nav-link").forEach(link => {
        link.addEventListener("click", () => {
            navMenu.classList.remove("show-menu");
            menuToggle.innerHTML = "<i class='bx bx-menu'></i>";
        });
    });
}

/* ========== SMOOTH SCROLL ========== */
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener("click", function (e) {
        const id = this.getAttribute("href");
        if (id === "#") return;
        const target = document.querySelector(id);
        if (target) {
            e.preventDefault();
            target.scrollIntoView({ behavior: "smooth" });
        }
    });
});

/* ========== ACTIVE NAV LINK ========== */
const sections = document.querySelectorAll("section[id]");

window.addEventListener("scroll", () => {
    const y = window.pageYOffset;
    sections.forEach(sec => {
        const top = sec.offsetTop - 120;
        const link = document.querySelector(`.nav-menu a[href="#${sec.id}"]`);
        if (!link) return;
        link.classList.toggle("active", y > top && y <= top + sec.offsetHeight);
    });
});

/* ========== CODE WINDOW FADE IN ========== */
const codeWindow = document.querySelector(".code-window");

if (codeWindow) {
    codeWindow.style.opacity = "0";
    codeWindow.style.transform = "translateY(50px)";
    window.addEventListener("load", () => {
        setTimeout(() => {
            codeWindow.style.transition = "all .9s cubic-bezier(0.16, 1, 0.3, 1)";
            codeWindow.style.opacity = "1";
            codeWindow.style.transform = "translateY(0)";
        }, 300);
    });
}

/* ========== HERO PARALLAX ========== */
const hero = document.querySelector(".hero");

if (hero) {
    window.addEventListener("mousemove", e => {
        const x = (window.innerWidth / 2 - e.pageX) / 60;
        const y = (window.innerHeight / 2 - e.pageY) / 60;
        hero.style.backgroundPosition = `${x}px ${y}px`;
    });
}

/* ========== CARD HOVER ========== */
document.querySelectorAll(
    ".project-card, .skill-card, .certificate-card, .achievement-card, .contact-card, .timeline-card"
).forEach(card => {
    card.addEventListener("mouseenter", () => {
        card.style.transition = "transform .3s ease, border-color .3s ease, box-shadow .3s ease";
        card.style.transform = "translateY(-10px) scale(1.02)";
    });
    card.addEventListener("mouseleave", () => {
        card.style.transform = "translateY(0) scale(1)";
    });
});

/* ========== SCROLL TO TOP ========== */
const scrollTopBtn = document.getElementById("scrollTop");

if (scrollTopBtn) {
    window.addEventListener("scroll", () => {
        scrollTopBtn.classList.toggle("show-scroll", window.scrollY > 300);
    });
    scrollTopBtn.addEventListener("click", () => {
        window.scrollTo({ top: 0, behavior: "smooth" });
    });
}

/* ========== TYPEWRITER ========== */
const typingText = document.getElementById("typing-text");

if (typingText) {
    const roles = [
        "AI Development Associate",
        "Java Full Stack Developer",
        "Spring Boot Developer",
        "Problem Solver"
    ];
    let roleIndex = 0, charIndex = 0, isDeleting = false;

    function type() {
        const current = roles[roleIndex];
        charIndex += isDeleting ? -1 : 1;
        typingText.textContent = current.substring(0, charIndex);

        let speed = isDeleting ? 40 : 80;

        if (!isDeleting && charIndex === current.length) {
            speed = 1500;
            isDeleting = true;
        } else if (isDeleting && charIndex === 0) {
            isDeleting = false;
            roleIndex = (roleIndex + 1) % roles.length;
            speed = 300;
        }
        setTimeout(type, speed);
    }

    setTimeout(type, 800);
}

/* ========== FOOTER YEAR ========== */
const yearSpan = document.getElementById("year");
if (yearSpan) yearSpan.textContent = new Date().getFullYear();