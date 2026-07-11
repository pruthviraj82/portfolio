/*=========================================
        LOADING & INITIALIZATION
=========================================*/

window.addEventListener("load", () => {
    document.body.classList.add("loaded");
    console.log("Portfolio Loaded Successfully");
    
    // Run syntax highlighter on the code window mockup
    highlightJavaCode();
});

/*=========================================
        JAVA CODE SYNTAX HIGHLIGHTER
=========================================*/

function highlightJavaCode() {
    const codeElement = document.querySelector(".code-window code");
    if (!codeElement) return;

    let codeText = codeElement.textContent; // get clean raw text

    // Escape HTML special characters
    codeText = codeText
        .replace(/&/g, "&amp;")
        .replace(/</g, "&lt;")
        .replace(/>/g, "&gt;");

    // Replace strings first with placeholders to avoid keyword collision
    const strings = [];
    codeText = codeText.replace(/"([^"\\]|\\.)*"/g, (match) => {
        strings.push(match);
        return `__STR_${strings.length - 1}__`;
    });

    // Keywords
    const keywords = /\b(public|class|private|void|new|return)\b/g;
    codeText = codeText.replace(keywords, '<span class="keyword">$1</span>');

    // Types/Classes
    const types = /\b(String|Developer|System|out)\b/g;
    codeText = codeText.replace(types, '<span class="type">$1</span>');

    // Methods
    codeText = codeText.replace(/\b(\w+)(?=\()/g, '<span class="method">$1</span>');

    // Restore strings wrapped in span
    strings.forEach((str, index) => {
        codeText = codeText.replace(`__STR_${index}__`, `<span class="string">${str}</span>`);
    });

    codeElement.innerHTML = codeText;
}

/*=========================================
        MOBILE MENU DRAWER
=========================================*/

const menuToggle = document.querySelector(".menu-toggle");
const navMenu = document.querySelector(".nav-menu");

if (menuToggle && navMenu) {
    menuToggle.addEventListener("click", () => {
        navMenu.classList.toggle("show-menu");
        if (navMenu.classList.contains("show-menu")) {
            menuToggle.innerHTML = "<i class='bx bx-x'></i>";
        } else {
            menuToggle.innerHTML = "<i class='bx bx-menu'></i>";
        }
    });

    // Close menu after click on links
    document.querySelectorAll(".nav-link").forEach(link => {
        link.addEventListener("click", () => {
            navMenu.classList.remove("show-menu");
            menuToggle.innerHTML = "<i class='bx bx-menu'></i>";
        });
    });
}

/*=========================================
        SMOOTH SCROLL
=========================================*/

document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener("click", function (e) {
        const targetId = this.getAttribute("href");
        if (targetId === "#") return;
        
        e.preventDefault();
        const target = document.querySelector(targetId);
        if (target) {
            target.scrollIntoView({
                behavior: "smooth"
            });
        }
    });
});

/*=========================================
        ACTIVE SCROLL LINK HIGHLIGHT
=========================================*/

const sections = document.querySelectorAll("section[id]");

window.addEventListener("scroll", () => {
    const scrollY = window.pageYOffset;
    
    sections.forEach(current => {
        const sectionHeight = current.offsetHeight;
        const sectionTop = current.offsetTop - 120;
        const sectionId = current.getAttribute("id");
        const navLink = document.querySelector(`.nav-menu a[href*=${sectionId}]`);
        
        if (navLink) {
            if (scrollY > sectionTop && scrollY <= sectionTop + sectionHeight) {
                navLink.classList.add("active");
            } else {
                navLink.classList.remove("active");
            }
        }
    });
});

/*=========================================
        SKILL BAR ANIMATION
=========================================*/

const progressBars = document.querySelectorAll(".progress-bar");

if (progressBars.length > 0) {
    const skillObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const bar = entry.target;
                const matchResult = bar.className.match(/w\d+/);
                if (matchResult) {
                    const width = matchResult[0].replace("w", "");
                    bar.style.width = "0%";
                    setTimeout(() => {
                        bar.style.transition = "width 1.5s cubic-bezier(0.1, 0.7, 0.1, 1)";
                        bar.style.width = width + "%";
                    }, 200);
                }
                // Stop observing after animating
                skillObserver.unobserve(bar);
            }
        });
    }, { threshold: 0.1 });

    progressBars.forEach(bar => {
        skillObserver.observe(bar);
    });
}

/*=========================================
        CODE WINDOW FADE IN
=========================================*/

const codeWindow = document.querySelector(".code-window");

if (codeWindow) {
    window.addEventListener("load", () => {
        codeWindow.style.opacity = "0";
        codeWindow.style.transform = "translateY(50px)";
        setTimeout(() => {
            codeWindow.style.transition = "all .9s cubic-bezier(0.16, 1, 0.3, 1)";
            codeWindow.style.opacity = "1";
            codeWindow.style.transform = "translateY(0)";
        }, 300);
    });
}

/*=========================================
        HERO PARALLAX EFFECT
=========================================*/

const hero = document.querySelector(".hero");

if (hero) {
    window.addEventListener("mousemove", (e) => {
        const x = (window.innerWidth / 2 - e.pageX) / 60;
        const y = (window.innerHeight / 2 - e.pageY) / 60;
        hero.style.backgroundPosition = `${x}px ${y}px`;
    });
}

/*=========================================
        CARD HOVER EFFECT
=========================================*/

const cards = document.querySelectorAll(
    ".project-card, .skill-card, .certificate-card, .achievement-card, .contact-card"
);

cards.forEach(card => {
    card.addEventListener("mouseenter", () => {
        card.style.transition = "transform .3s ease, border-color .3s ease, box-shadow .3s ease";
        card.style.transform = "translateY(-10px) scale(1.02)";
    });
    card.addEventListener("mouseleave", () => {
        card.style.transform = "translateY(0) scale(1)";
    });
});

/*=========================================
        SCROLL TO TOP BUTTON
=========================================*/

const scrollTopBtn = document.getElementById("scrollTop");

if (scrollTopBtn) {
    window.addEventListener("scroll", () => {
        if (window.scrollY > 300) {
            scrollTopBtn.classList.add("show-scroll");
        } else {
            scrollTopBtn.classList.remove("show-scroll");
        }
    });

    scrollTopBtn.addEventListener("click", () => {
        window.scrollTo({
            top: 0,
            behavior: "smooth"
        });
    });
}

/*=========================================
        TYPEWRITER EFFECT
=========================================*/

const typingText = document.getElementById("typing-text");

if (typingText) {
    const roles = ["Java Backend Developer", "Software Engineer", "Problem Solver"];
    let roleIndex = 0;
    let charIndex = 0;
    let isDeleting = false;

    function type() {
        const currentRole = roles[roleIndex];
        
        if (isDeleting) {
            typingText.textContent = currentRole.substring(0, charIndex - 1);
            charIndex--;
        } else {
            typingText.textContent = currentRole.substring(0, charIndex + 1);
            charIndex++;
        }

        let typeSpeed = isDeleting ? 40 : 80;

        if (!isDeleting && charIndex === currentRole.length) {
            typeSpeed = 1500; // Pause at full word
            isDeleting = true;
        } else if (isDeleting && charIndex === 0) {
            isDeleting = false;
            roleIndex = (roleIndex + 1) % roles.length;
            typeSpeed = 300; // Pause before typing next word
        }

        setTimeout(type, typeSpeed);
    }

    // Start typing loop after DOM is loaded
    document.addEventListener("DOMContentLoaded", () => {
        setTimeout(type, 800);
    });
}

/*=========================================
        DYNAMIC FOOTER YEAR
=========================================*/

const yearSpan = document.getElementById("year");

if (yearSpan) {
    yearSpan.textContent = new Date().getFullYear();
}
