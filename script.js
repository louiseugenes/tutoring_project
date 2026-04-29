const body = document.body;
const header = document.querySelector(".site-header");
const infoModal = document.querySelector("#info-modal");
const contactModal = document.querySelector("#contact-modal");
const revealItems = document.querySelectorAll(".reveal");

let activeModal = null;

function openModal(modal) {
  if (activeModal) {
    closeModal(activeModal);
  }

  activeModal = modal;
  modal.classList.add("is-open");
  modal.setAttribute("aria-hidden", "false");
  body.classList.add("modal-open");

  const closeButton = modal.querySelector("[data-close-modal]");
  if (closeButton) {
    closeButton.focus();
  }
}

function closeModal(modal) {
  modal.classList.remove("is-open");
  modal.setAttribute("aria-hidden", "true");
  body.classList.remove("modal-open");
  activeModal = null;
}

document.querySelectorAll("[data-open-info]").forEach((button) => {
  button.addEventListener("click", () => openModal(infoModal));
});

document.querySelectorAll("[data-open-contact]").forEach((button) => {
  button.addEventListener("click", () => openModal(contactModal));
});

document.querySelectorAll("[data-close-modal]").forEach((button) => {
  button.addEventListener("click", () => {
    const modal = button.closest(".modal");
    if (modal) {
      closeModal(modal);
    }
  });
});

document.addEventListener("keydown", (event) => {
  if (event.key === "Escape" && activeModal) {
    closeModal(activeModal);
  }
});

function updateHeaderState() {
  header.classList.toggle("is-scrolled", window.scrollY > 12);
}

updateHeaderState();
window.addEventListener("scroll", updateHeaderState, { passive: true });

const observer = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("is-visible");
        observer.unobserve(entry.target);
      }
    });
  },
  { threshold: 0.18 }
);

revealItems.forEach((item) => observer.observe(item));
