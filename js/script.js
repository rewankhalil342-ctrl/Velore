// Velora website interactions

// 1. Mobile navigation menu
const menuButton = document.querySelector(".menu-toggle");
const navigationLinks = document.querySelector(".nav-links");

if (menuButton && navigationLinks) {
  menuButton.addEventListener("click", () => {
    const isOpen = navigationLinks.classList.toggle("open");
    menuButton.setAttribute("aria-expanded", isOpen);
    menuButton.textContent = isOpen ? "✕" : "☰";
  });
}

// 2. Live product search and filter
const productSearch = document.getElementById("productSearch");
const productCards = document.querySelectorAll(".product-card");
const resultCount = document.getElementById("resultCount");
const emptyMessage = document.getElementById("emptyMessage");

if (productSearch) {
  productSearch.addEventListener("input", () => {
    const searchText = productSearch.value.toLowerCase().trim();
    let visibleProducts = 0;

    productCards.forEach((card) => {
      const productName = card.dataset.name.toLowerCase();
      const isMatch = productName.includes(searchText);
      card.hidden = !isMatch;
      if (isMatch) visibleProducts++;
    });

    resultCount.textContent = `${visibleProducts} products`;
    emptyMessage.hidden = visibleProducts !== 0;
  });
}

// 3. Contact form validation with messages under each field
const contactForm = document.getElementById("contactForm");

if (contactForm) {
  contactForm.addEventListener("submit", (event) => {
    event.preventDefault();

    const name = document.getElementById("name").value.trim();
    const email = document.getElementById("email").value.trim();
    const subject = document.getElementById("subject").value.trim();
    const message = document.getElementById("message").value.trim();

    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    const fields = [
      { id: "nameError", message: name ? "" : "Please enter your name." },
      { id: "emailError", message: !email ? "Please enter your email." : (!emailPattern.test(email) ? "Please enter a valid email address." : "") },
      { id: "subjectError", message: subject ? "" : "Please enter a subject." },
      { id: "messageError", message: message ? "" : "Please write a message." }
    ];

    let hasError = false;
    fields.forEach((field) => {
      document.getElementById(field.id).textContent = field.message;
      if (field.message) hasError = true;
    });

    const successMessage = document.getElementById("formSuccess");
    if (hasError) {
      successMessage.textContent = "";
      return;
    }

    successMessage.textContent = "Thank you! Your message has been checked successfully.";
    contactForm.reset();
  });
}
