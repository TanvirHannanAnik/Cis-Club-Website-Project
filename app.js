// ========== HAMBURGER MENU TOGGLE ==========
const hamburger = document.getElementById("hamburger");
const navMenu = document.getElementById("nav-menu");
const navLinks = document.querySelectorAll(".nav-link");

if (hamburger) {
  hamburger.addEventListener("click", () => {
    navMenu.classList.toggle("active");
    hamburger.classList.toggle("active");
  });
}

// Close menu when a link is clicked
navLinks.forEach((link) => {
  link.addEventListener("click", () => {
    navMenu.classList.remove("active");
    if (hamburger) hamburger.classList.remove("active");
  });
});

// ========== HERO SLIDER ==========
let currentSlide = 0;
const slides = document.querySelectorAll(".slide");
const prevBtn = document.getElementById("prev-slide");
const nextBtn = document.getElementById("next-slide");
const sliderDots = document.getElementById("slider-dots");

// Create dots for slider
function createDots() {
  if (!sliderDots) return;
  slides.forEach((_, index) => {
    const dot = document.createElement("div");
    dot.classList.add("dot");
    if (index === 0) dot.classList.add("active");
    dot.addEventListener("click", () => goToSlide(index));
    sliderDots.appendChild(dot);
  });
}

function showSlide(n) {
  slides.forEach((slide) => slide.classList.remove("active"));
  const dots = document.querySelectorAll(".dot");
  dots.forEach((dot) => dot.classList.remove("active"));

  if (slides[n]) {
    slides[n].classList.add("active");
    if (dots[n]) dots[n].classList.add("active");
  }
}

function nextSlide() {
  currentSlide = (currentSlide + 1) % slides.length;
  showSlide(currentSlide);
}

function prevSlide() {
  currentSlide = (currentSlide - 1 + slides.length) % slides.length;
  showSlide(currentSlide);
}

function goToSlide(n) {
  currentSlide = n;
  showSlide(currentSlide);
}

// Initialize slider
if (slides.length > 0) {
  createDots();
  showSlide(0);

  if (prevBtn) prevBtn.addEventListener("click", prevSlide);
  if (nextBtn) nextBtn.addEventListener("click", nextSlide);

  // Auto-rotate slider every 5 seconds
  setInterval(nextSlide, 5000);
}

// ========== SCROLL TO TOP BUTTON ==========
const scrollTopBtn = document.getElementById("scroll-top");

window.addEventListener("scroll", () => {
  if (window.pageYOffset > 300) {
    scrollTopBtn.classList.add("show");
  } else {
    scrollTopBtn.classList.remove("show");
  }
});

if (scrollTopBtn) {
  scrollTopBtn.addEventListener("click", () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  });
}

// ========== EVENT FILTERING ==========
const filterBtns = document.querySelectorAll(".filter-btn");
const eventSearch = document.getElementById("event-search");
const eventCards = document.querySelectorAll(".event-card");

function filterEvents(category, searchTerm = "") {
  eventCards.forEach((card) => {
    const cardCategory = card.getAttribute("data-category");
    const cardText = card.textContent.toLowerCase();

    const matchesCategory = category === "all" || cardCategory === category;
    const matchesSearch =
      searchTerm === "" || cardText.includes(searchTerm.toLowerCase());

    if (matchesCategory && matchesSearch) {
      card.style.display = "";
      card.classList.add("fade-in");
    } else {
      card.style.display = "none";
    }
  });
}

filterBtns.forEach((btn) => {
  btn.addEventListener("click", () => {
    filterBtns.forEach((b) => b.classList.remove("active"));
    btn.classList.add("active");
    const searchTerm = eventSearch ? eventSearch.value : "";
    filterEvents(btn.getAttribute("data-filter"), searchTerm);
  });
});

if (eventSearch) {
  eventSearch.addEventListener("input", (e) => {
    const activeFilter = document.querySelector(".filter-btn.active");
    const category = activeFilter
      ? activeFilter.getAttribute("data-filter")
      : "all";
    filterEvents(category, e.target.value);
  });
}

// ========== FORM VALIDATION ==========

// Join Form Validation
const joinForm = document.getElementById("join-form");
if (joinForm) {
  joinForm.addEventListener("submit", (e) => {
    e.preventDefault();

    if (validateJoinForm()) {
      showFormMessage(
        "join-form-message",
        "Thank you for joining CIS Club! Check your email for confirmation.",
        "success"
      );
      joinForm.reset();
      document
        .querySelectorAll(".error-message")
        .forEach((el) => (el.textContent = ""));
    }
  });
}

function validateJoinForm() {
  let isValid = true;
  clearErrors();

  // First Name
  const firstName = document.getElementById("first-name");
  if (!firstName || firstName.value.trim() === "") {
    showError("error-first-name", "First name is required");
    isValid = false;
  }

  // Last Name
  const lastName = document.getElementById("last-name");
  if (!lastName || lastName.value.trim() === "") {
    showError("error-last-name", "Last name is required");
    isValid = false;
  }

  // Email
  const email = document.getElementById("email");
  if (!email || !isValidEmail(email.value)) {
    showError("error-email", "Valid email is required");
    isValid = false;
  }

  // Student ID
  const studentId = document.getElementById("student-id");
  if (!studentId || studentId.value.trim() === "") {
    showError("error-student-id", "Student ID is required");
    isValid = false;
  }

  // Major
  const major = document.getElementById("major");
  if (!major || major.value === "") {
    showError("error-major", "Please select your major");
    isValid = false;
  }

  // Year
  const year = document.getElementById("year");
  if (!year || year.value === "") {
    showError("error-year", "Please select your year of study");
    isValid = false;
  }

  // Phone (optional but validate if provided)
  const phone = document.getElementById("phone");
  if (phone && phone.value && !isValidPhone(phone.value)) {
    showError("error-phone", "Valid phone number is required");
    isValid = false;
  }

  // Interests
  const interests = document.querySelectorAll(
    'input[name="interests"]:checked'
  );
  if (interests.length === 0) {
    showError("error-interests", "Please select at least one interest");
    isValid = false;
  }

  // Experience Level
  const experience = document.querySelector('input[name="experience"]:checked');
  if (!experience) {
    showError("error-experience", "Please select an experience level");
    isValid = false;
  }

  // Terms and Privacy
  const terms = document.getElementById("terms");
  const privacy = document.getElementById("privacy");
  if (!terms || !terms.checked) {
    showError("error-terms", "You must agree to receive emails");
    isValid = false;
  }
  if (!privacy || !privacy.checked) {
    showError("error-privacy", "You must agree to the privacy policy");
    isValid = false;
  }

  return isValid;
}

// Contact Form Validation
const contactForm = document.getElementById("contact-form");
if (contactForm) {
  contactForm.addEventListener("submit", (e) => {
    e.preventDefault();

    if (validateContactForm()) {
      showFormMessage(
        "contact-form-message",
        "Message sent successfully! We'll get back to you soon.",
        "success"
      );
      contactForm.reset();
      document
        .querySelectorAll(".error-message")
        .forEach((el) => (el.textContent = ""));
    }
  });
}

function validateContactForm() {
  let isValid = true;
  clearErrors();

  // Name
  const name = document.getElementById("contact-name");
  if (!name || name.value.trim() === "") {
    showError("error-contact-name", "Name is required");
    isValid = false;
  }

  // Email
  const email = document.getElementById("contact-email");
  if (!email || !isValidEmail(email.value)) {
    showError("error-contact-email", "Valid email is required");
    isValid = false;
  }

  // Subject
  const subject = document.getElementById("contact-subject");
  if (!subject || subject.value === "") {
    showError("error-contact-subject", "Please select a subject");
    isValid = false;
  }

  // Phone (optional)
  const phone = document.getElementById("contact-phone");
  if (phone && phone.value && !isValidPhone(phone.value)) {
    showError("error-contact-phone", "Valid phone number is required");
    isValid = false;
  }

  // Message
  const message = document.getElementById("contact-message");
  if (!message || message.value.trim() === "") {
    showError("error-contact-message", "Message is required");
    isValid = false;
  } else if (message.value.trim().length < 10) {
    showError(
      "error-contact-message",
      "Message must be at least 10 characters"
    );
    isValid = false;
  }

  return isValid;
}

// Login Form Validation
const loginForm = document.getElementById("login-form");
if (loginForm) {
  loginForm.addEventListener("submit", (e) => {
    e.preventDefault();

    if (validateLoginForm()) {
      showFormMessage(
        "login-form-message",
        "Login successful! Redirecting...",
        "success"
      );
      setTimeout(() => {
        window.location.href = "index.html";
      }, 1500);
    }
  });
}

function validateLoginForm() {
  let isValid = true;
  clearErrors();

  // Email
  const email = document.getElementById("login-email");
  if (!email || !isValidEmail(email.value)) {
    showError("error-login-email", "Valid email is required");
    isValid = false;
  }

  // Password
  const password = document.getElementById("login-password");
  if (!password || password.value === "") {
    showError("error-login-password", "Password is required");
    isValid = false;
  } else if (password.value.length < 6) {
    showError("error-login-password", "Password must be at least 6 characters");
    isValid = false;
  }

  return isValid;
}

// Signup Form Validation
const signupForm = document.getElementById("signup-form");
if (signupForm) {
  signupForm.addEventListener("submit", (e) => {
    e.preventDefault();

    if (validateSignupForm()) {
      showFormMessage(
        "signup-form-message",
        "Account created successfully! Redirecting to login...",
        "success"
      );
      setTimeout(() => {
        window.location.href = "login.html";
      }, 1500);
    }
  });
}

function validateSignupForm() {
  let isValid = true;
  clearErrors();

  // First Name
  const firstName = document.getElementById("signup-first-name");
  if (!firstName || firstName.value.trim() === "") {
    showError("error-signup-first-name", "First name is required");
    isValid = false;
  }

  // Last Name
  const lastName = document.getElementById("signup-last-name");
  if (!lastName || lastName.value.trim() === "") {
    showError("error-signup-last-name", "Last name is required");
    isValid = false;
  }

  // Email
  const email = document.getElementById("signup-email");
  if (!email || !isValidEmail(email.value)) {
    showError("error-signup-email", "Valid email is required");
    isValid = false;
  }

  // Student ID
  const studentId = document.getElementById("signup-student-id");
  if (!studentId || studentId.value.trim() === "") {
    showError("error-signup-student-id", "Student ID is required");
    isValid = false;
  }

  // Password
  const password = document.getElementById("signup-password");
  if (!password || !isValidPassword(password.value)) {
    showError(
      "error-signup-password",
      "Password must be at least 8 characters with uppercase, lowercase, and numbers"
    );
    isValid = false;
  }

  // Confirm Password
  const confirmPassword = document.getElementById("signup-confirm-password");
  if (!confirmPassword || confirmPassword.value !== password.value) {
    showError("error-signup-confirm-password", "Passwords do not match");
    isValid = false;
  }

  // Terms
  const terms = document.getElementById("signup-terms");
  if (!terms || !terms.checked) {
    showError(
      "error-signup-terms",
      "You must agree to the terms and conditions"
    );
    isValid = false;
  }

  // Privacy
  const privacy = document.getElementById("signup-privacy");
  if (!privacy || !privacy.checked) {
    showError("error-signup-privacy", "You must agree to the privacy policy");
    isValid = false;
  }

  return isValid;
}

// ========== VALIDATION HELPER FUNCTIONS ==========

function isValidEmail(email) {
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return emailRegex.test(email);
}

function isValidPhone(phone) {
  const phoneRegex = /^[\d\s\-\+\(\)]{10,}$/;
  return phoneRegex.test(phone.replace(/\s/g, ""));
}

function isValidPassword(password) {
  // At least 8 chars, 1 uppercase, 1 lowercase, 1 number
  const passwordRegex = /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d).{8,}$/;
  return passwordRegex.test(password);
}

function showError(elementId, message) {
  const errorEl = document.getElementById(elementId);
  if (errorEl) {
    errorEl.textContent = message;
  }
}

function clearErrors() {
  document.querySelectorAll(".error-message").forEach((el) => {
    el.textContent = "";
  });
}

function showFormMessage(elementId, message, type) {
  const messageEl = document.getElementById(elementId);
  if (messageEl) {
    messageEl.textContent = message;
    messageEl.className = `form-message ${type}`;

    // Auto-hide after 5 seconds
    setTimeout(() => {
      messageEl.textContent = "";
      messageEl.className = "form-message";
    }, 5000);
  }
}

// ========== PASSWORD VISIBILITY TOGGLE ==========

function setupPasswordToggle(toggleId, inputId) {
  const toggleBtn = document.getElementById(toggleId);
  const passwordInput = document.getElementById(inputId);

  if (toggleBtn && passwordInput) {
    toggleBtn.addEventListener("click", () => {
      const type =
        passwordInput.getAttribute("type") === "password" ? "text" : "password";
      passwordInput.setAttribute("type", type);
      toggleBtn.textContent = type === "password" ? "👁" : "👁‍🗨";
    });
  }
}

// Setup password toggles for login
setupPasswordToggle("toggle-password", "login-password");

// Setup password toggles for signup
setupPasswordToggle("toggle-signup-password", "signup-password");
setupPasswordToggle("toggle-confirm-password", "signup-confirm-password");


// Close lightbox when clicking outside
if (lightbox) {
  lightbox.addEventListener("click", (e) => {
    if (e.target === lightbox) {
      closeLightbox();
    }
  });
}

// Keyboard navigation for lightbox
document.addEventListener("keydown", (e) => {
  if (!lightbox || !lightbox.classList.contains("active")) return;
  if (e.key === "Escape") closeLightbox();
});

// */

// ========== ACTIVE NAV LINK UPDATER ==========

window.addEventListener("load", () => {
  const currentPage = window.location.pathname.split("/").pop() || "index.html";
  navLinks.forEach((link) => {
    const href = link.getAttribute("href");
    if (href === currentPage || (currentPage === "" && href === "index.html")) {
      link.classList.add("active");
    } else {
      link.classList.remove("active");
    }
  });
});

// ========== SMOOTH SCROLL BEHAVIOR ==========

document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
  anchor.addEventListener("click", function (e) {
    const href = this.getAttribute("href");
    if (
      href !== "#" &&
      href !== "#facebook" &&
      href !== "#twitter" &&
      href !== "#instagram" &&
      href !== "#linkedin" &&
      href !== "#forgot"
    ) {
      e.preventDefault();
      const target = document.querySelector(href);
      if (target) {
        target.scrollIntoView({ behavior: "smooth", block: "start" });
      }
    }
  });
});

// ========== FADE IN ANIMATION ==========

const style = document.createElement("style");
style.textContent = `
    @keyframes fadeIn {
        from {
            opacity: 0;
            transform: translateY(10px);
        }
        to {
            opacity: 1;
            transform: translateY(0);
        }
    }
    
    .fade-in {
        animation: fadeIn 0.3s ease-in-out;
    }
`;
document.head.appendChild(style);

// ========== ACCESSIBILITY ENHANCEMENTS ==========

// Ensure proper focus management for forms
document
  .querySelectorAll("form input, form select, form textarea")
  .forEach((element) => {
    element.addEventListener("invalid", (e) => {
      e.preventDefault();
    });
  });

// Add focus styles to interactive elements
document.addEventListener("keydown", (e) => {
  if (e.key === "Tab") {
    document.body.classList.add("keyboard-nav");
  }
});

document.addEventListener("mousedown", () => {
  document.body.classList.remove("keyboard-nav");
});

// ========== UTILITY FUNCTIONS ==========

// Log that the script is loaded
console.log("CIS Club Website - JavaScript loaded successfully");
