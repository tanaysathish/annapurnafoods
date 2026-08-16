// Hero image slideshow
const heroSlides = document.querySelectorAll(".hero-slide");
const heroDots = document.querySelectorAll(".hero-dot");
const heroPrev = document.querySelector(".hero-slide-prev");
const heroNext = document.querySelector(".hero-slide-next");
const heroSlideshow = document.querySelector(".hero-slides");

let currentHeroSlide = 0;
let heroTimer;

function showHeroSlide(index) {
  if (!heroSlides.length) return;

  currentHeroSlide = (index + heroSlides.length) % heroSlides.length;

  heroSlides.forEach((slide, i) => {
    slide.classList.toggle("active", i === currentHeroSlide);
  });

  heroDots.forEach((dot, i) => {
    dot.classList.toggle("active", i === currentHeroSlide);
  });
}

function startHeroSlideshow() {
  clearInterval(heroTimer);
  heroTimer = setInterval(() => {
    showHeroSlide(currentHeroSlide + 1);
  }, 5000);
}

heroNext?.addEventListener("click", () => {
  showHeroSlide(currentHeroSlide + 1);
  startHeroSlideshow();
});

heroPrev?.addEventListener("click", () => {
  showHeroSlide(currentHeroSlide - 1);
  startHeroSlideshow();
});

heroDots.forEach((dot, index) => {
  dot.addEventListener("click", () => {
    showHeroSlide(index);
    startHeroSlideshow();
  });
});

heroSlideshow?.addEventListener("mouseenter", () => clearInterval(heroTimer));
heroSlideshow?.addEventListener("mouseleave", startHeroSlideshow);

showHeroSlide(0);
startHeroSlideshow();
const header = document.querySelector("[data-header]");
const menuToggle = document.querySelector(".menu-toggle");
const viewMoreBtn = document.getElementById("view-more-btn");
const allBrandsContainer = document.querySelector(".all-brands-container");

menuToggle?.addEventListener("click", () => {
  const isOpen = header.classList.toggle("is-open");
  menuToggle.setAttribute("aria-expanded", String(isOpen));
});

document.querySelectorAll(".site-nav a").forEach((link) => {
  link.addEventListener("click", () => {
    header.classList.remove("is-open");
    menuToggle?.setAttribute("aria-expanded", "false");
  });
});

// View More brands toggle functionality
viewMoreBtn?.addEventListener("click", () => {
  const isExpanded = viewMoreBtn.getAttribute("aria-expanded") === "true";
  const newExpandedState = !isExpanded;
  
  viewMoreBtn.setAttribute("aria-expanded", String(newExpandedState));
  allBrandsContainer.classList.toggle("visible");
  
  // Add smooth stagger animation when brands section opens
  const cards = document.querySelectorAll(".all-brands-grid article");

  cards.forEach((card, index) => {
    card.style.transitionDelay = `${index * 35}ms`;
  });
  
  // Update button text
  const span = viewMoreBtn.querySelector("span");
  if (newExpandedState) {
    span.textContent = "Click to view less brands";
  } else {
    span.textContent = "Click to view more brands";
  }
  
  // Recreate icons if Lucide is available
  if (window.lucide) {
    window.lucide.createIcons();
  }
});

window.lucide?.createIcons();