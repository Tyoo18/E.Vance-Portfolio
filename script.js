//   Tailwind Configuration

tailwind.config = {
  theme: {
    extend: {
      colors: {
        background: "#0a0a0a" /* Deep Off-Black */,
        foreground: "#F9F6F0" /* Cream / Off-White */,
        accent: "#9BA993" /* Muted Sage Green */,
        surface: "#141414" /* Slightly lighter than bg for cards */,
        border: "#262626" /* Subtle border color */,
      },
      fontFamily: {
        sans: ['"Plus Jakarta Sans"', "sans-serif"],
        display: ['"Syne"', "sans-serif"],
      },
      transitionTimingFunction: {
        expo: "cubic-bezier(0.16, 1, 0.3, 1)",
      },
    },
  },
};

// Scripts

// 1. Custom Cursor Logic (Vanilla JS)
const cursor = document.getElementById("custom-cursor");
const hoverTargets = document.querySelectorAll(".hover-target, a, button");

// Update cursor position on mousemove
document.addEventListener("mousemove", (e) => {
  // Using requestAnimationFrame for smoother performance
  requestAnimationFrame(() => {
    cursor.style.left = e.clientX + "px";
    cursor.style.top = e.clientY + "px";
  });
});

// Add hover state to custom cursor
hoverTargets.forEach((target) => {
  target.addEventListener("mouseenter", () => {
    cursor.classList.add("hovered");
  });
  target.addEventListener("mouseleave", () => {
    cursor.classList.remove("hovered");
  });
});

// 2. Mobile Menu Toggle
const mobileMenuBtn = document.getElementById("mobile-menu-btn");
const mobileMenu = document.getElementById("mobile-menu");
const line1 = document.getElementById("line1");
const line2 = document.getElementById("line2");
const mobileLinks = document.querySelectorAll(".mobile-link");
let isMenuOpen = false;

function toggleMenu() {
  isMenuOpen = !isMenuOpen;
  if (isMenuOpen) {
    mobileMenu.classList.remove("opacity-0", "pointer-events-none");
    mobileMenu.classList.add("opacity-100", "pointer-events-auto");
    // Animate hamburger to X
    line1.classList.add("translate-y-[3.5px]", "rotate-45");
    line2.classList.add("-translate-y-[3.5px]", "-rotate-45");
    document.body.style.overflow = "hidden"; // Prevent scrolling
  } else {
    mobileMenu.classList.remove("opacity-100", "pointer-events-auto");
    mobileMenu.classList.add("opacity-0", "pointer-events-none");
    // Revert hamburger
    line1.classList.remove("translate-y-[3.5px]", "rotate-45");
    line2.classList.remove("-translate-y-[3.5px]", "-rotate-45");
    document.body.style.overflow = "";
  }
}

mobileMenuBtn.addEventListener("click", toggleMenu);
mobileLinks.forEach((link) =>
  link.addEventListener("click", () => {
    if (isMenuOpen) toggleMenu();
  }),
);

// 3. Scroll Reveal Animation (Intersection Observer)
const revealElements = document.querySelectorAll(".reveal");

const revealObserver = new IntersectionObserver(
  (entries, observer) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        // Add slight delay based on document flow if desired, here just adding class
        entry.target.classList.add("active");
        observer.unobserve(entry.target); // Only reveal once
      }
    });
  },
  {
    root: null,
    threshold: 0.1, // Trigger when 10% visible
    rootMargin: "0px 0px -50px 0px",
  },
);

revealElements.forEach((el) => revealObserver.observe(el));

// 4. Navbar Background on Scroll
const navbar = document.getElementById("navbar");
window.addEventListener("scroll", () => {
  if (window.scrollY > 50) {
    navbar.classList.add("py-3");
    navbar.classList.remove("py-5");
  } else {
    navbar.classList.add("py-5");
    navbar.classList.remove("py-3");
  }
});
