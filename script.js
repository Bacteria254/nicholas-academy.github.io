const menuToggle = document.querySelector(".menu-toggle");
const navLinks = document.querySelector(".nav-links");

menuToggle.addEventListener("click", () => {
  const isOpen = navLinks.classList.toggle("open");
  menuToggle.setAttribute("aria-expanded", String(isOpen));
});

navLinks.addEventListener("click", (event) => {
  if (event.target.matches("a")) {
    navLinks.classList.remove("open");
    menuToggle.setAttribute("aria-expanded", "false");
  }
});

const signInModal = document.querySelector("[data-sign-in-modal]");
const signInOpen = document.querySelector("[data-sign-in-open]");
const signInCloseButtons = document.querySelectorAll("[data-sign-in-close]");
const signInForm = document.querySelector(".sign-in-form");

const openSignIn = () => {
  signInModal.classList.add("open");
  signInModal.setAttribute("aria-hidden", "false");
  document.body.style.overflow = "hidden";
  signInModal.querySelector("input").focus();
};

const closeSignIn = () => {
  signInModal.classList.remove("open");
  signInModal.setAttribute("aria-hidden", "true");
  document.body.style.overflow = "";
};

signInOpen.addEventListener("click", openSignIn);
signInCloseButtons.forEach((button) => button.addEventListener("click", closeSignIn));

document.addEventListener("keydown", (event) => {
  if (event.key === "Escape" && signInModal.classList.contains("open")) {
    closeSignIn();
  }
});

signInForm.addEventListener("submit", (event) => {
  event.preventDefault();
});

const zerakiForm = document.querySelector("[data-zeraki-form]");
const zerakiError = document.querySelector("[data-zeraki-error]");

zerakiForm.addEventListener("submit", (event) => {
  event.preventDefault();
  const registrationInput = zerakiForm.elements.registration;
  const registrationNumber = registrationInput.value.trim();

  if (!registrationNumber) {
    zerakiError.textContent = "Please enter your registration number.";
    registrationInput.focus();
    return;
  }

  zerakiError.textContent = "";
  window.open("https://app.zeraki.co.ke/", "_blank", "noopener,noreferrer");
});

const whatsappShare = document.querySelector("[data-whatsapp-share]");

whatsappShare.addEventListener("click", (event) => {
  event.preventDefault();
  const pageUrl = "https://bacteria254.github.io/nicholas-academy.github.io/";
  const message = `Visit the Northbridge High School website: ${pageUrl}`;
  window.open(`https://wa.me/?text=${encodeURIComponent(message)}`, "_blank", "noopener,noreferrer");
});

const admissionsForm = document.querySelector("[data-admissions-form]");
const admissionsMessage = document.querySelector("[data-admissions-message]");

admissionsForm.addEventListener("submit", (event) => {
  event.preventDefault();
  admissionsMessage.textContent = "Thank you. Our admissions team will contact you soon.";
  admissionsForm.reset();
});
