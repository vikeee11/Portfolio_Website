// =============== Typing Effect ==================

const typingText = document.getElementById("typing-text");
const roles = [
  "Python Developer",
  "Django Backend Developer",
  "MySQL Developer",
  "Full-Stack Python Developer"
];

let idx = 0, char = 0, deleting = false;

function type() {
  const current = roles[idx];

  if (deleting) {
    typingText.textContent = current.substring(0, char--);
    if (char < 0) {
      deleting = false;
      idx = (idx + 1) % roles.length;
    }
  } else {
    typingText.textContent = current.substring(0, char++);
    if (char === current.length + 1) {
      deleting = true;
      setTimeout(type, 1000);
      return;
    }
  }

  setTimeout(type, deleting ? 60 : 100);
}

type();

// =============== Navbar Scroll Highlight ==================

const header = document.getElementById("header");
window.addEventListener("scroll", () => {
  header.classList.toggle("scrolled", window.scrollY > 100);
});

// =============== Mobile Menu ==================
const menuToggle = document.getElementById("menu-toggle");
const navMenu = document.getElementById("nav-menu");

menuToggle.addEventListener("click", () => {
  navMenu.classList.toggle("active");
});

// Close menu when clicking a link
document.querySelectorAll(".nav-link").forEach(link => {
  link.addEventListener("click", () => navMenu.classList.remove("active"));
});

// =============== Contact Form ==================

document.getElementById("contact-form").addEventListener("submit", e => {
  e.preventDefault();
  alert("Thank you! Your message has been sent.");
  e.target.reset();
});
