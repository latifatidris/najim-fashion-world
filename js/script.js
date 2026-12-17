"use strict";

// Replace this with the confirmed international WhatsApp number, digits only.
const WHATSAPP_NUMBER = "";

const menuToggle = document.querySelector(".menu-toggle");
const navLinks = document.querySelector(".nav-links");

function closeMenu() {
  menuToggle.classList.remove("active");
  navLinks.classList.remove("open");
  menuToggle.setAttribute("aria-expanded", "false");
  menuToggle.setAttribute("aria-label", "Open navigation menu");
}

menuToggle.addEventListener("click", () => {
  const isOpen = menuToggle.getAttribute("aria-expanded") === "true";
  menuToggle.classList.toggle("active", !isOpen);
  navLinks.classList.toggle("open", !isOpen);
  menuToggle.setAttribute("aria-expanded", String(!isOpen));
  menuToggle.setAttribute("aria-label", isOpen ? "Open navigation menu" : "Close navigation menu");
});

navLinks.querySelectorAll("a").forEach((link) => {
  link.addEventListener("click", closeMenu);
});

window.addEventListener("resize", () => {
  if (window.innerWidth > 860) closeMenu();
});

const revealItems = document.querySelectorAll(".reveal");
if ("IntersectionObserver" in window) {
  const revealObserver = new IntersectionObserver((entries, observer) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("visible");
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12 });
  revealItems.forEach((item) => revealObserver.observe(item));
} else {
  revealItems.forEach((item) => item.classList.add("visible"));
}

const filterButtons = document.querySelectorAll(".filter-button");
const productCards = document.querySelectorAll(".product-card");

filterButtons.forEach((button) => {
  button.addEventListener("click", () => {
    filterButtons.forEach((item) => {
      item.classList.remove("active");
      item.setAttribute("aria-pressed", "false");
    });
    button.classList.add("active");
    button.setAttribute("aria-pressed", "true");

    const filter = button.dataset.filter;
    productCards.forEach((card) => {
      const categories = card.dataset.category.split(" ");
      card.classList.toggle("hidden", filter !== "all" && !categories.includes(filter));
    });
  });
});

const galleryModal = document.querySelector("#gallery-modal");
const galleryModalImage = document.querySelector("#gallery-modal-image");

document.querySelectorAll(".gallery-item").forEach((item) => {
  item.addEventListener("click", () => {
    const image = item.querySelector("img");
    galleryModalImage.src = item.dataset.full;
    galleryModalImage.alt = image.alt;
    galleryModal.showModal();
  });
});

document.querySelectorAll("dialog").forEach((dialog) => {
  const closeButton = dialog.querySelector(".modal-close");
  closeButton.addEventListener("click", () => dialog.close());
  dialog.addEventListener("click", (event) => {
    const bounds = dialog.getBoundingClientRect();
    const outside = event.clientX < bounds.left || event.clientX > bounds.right || event.clientY < bounds.top || event.clientY > bounds.bottom;
    if (outside) dialog.close();
  });
});

const detailModal = document.querySelector("#detail-modal");
const detailTitle = document.querySelector("#detail-modal-title");
const detailDescription = document.querySelector("#detail-modal-description");
const detailPrice = document.querySelector("#detail-modal-price");
const detailOrderLink = document.querySelector("#detail-order-link");

function formatNaira(amount) {
  return `₦${Number(amount).toLocaleString("en-NG")}`;
}

document.querySelectorAll(".view-details").forEach((button) => {
  button.addEventListener("click", () => {
    detailTitle.textContent = button.dataset.name;
    detailDescription.textContent = button.dataset.description;
    detailPrice.textContent = `${formatNaira(button.dataset.price)} — sample price`;
    detailOrderLink.dataset.outfit = button.dataset.name;
    detailModal.showModal();
  });
});

const orderOutfit = document.querySelector("#order-outfit");
const orderQuantity = document.querySelector("#order-quantity");
const orderTotal = document.querySelector("#order-total");

function updateOrderTotal() {
  const selected = orderOutfit.options[orderOutfit.selectedIndex];
  const price = Number(selected.dataset.price || 0);
  const quantity = Math.max(1, Number(orderQuantity.value) || 1);
  orderTotal.innerHTML = `${formatNaira(price * quantity)} <small>sample price</small>`;
}

orderOutfit.addEventListener("change", updateOrderTotal);
orderQuantity.addEventListener("input", updateOrderTotal);

document.querySelectorAll(".order-button").forEach((button) => {
  button.addEventListener("click", () => {
    const option = Array.from(orderOutfit.options).find((item) => item.value === button.dataset.name);
    if (option) {
      orderOutfit.value = button.dataset.name;
      updateOrderTotal();
      document.querySelector("#order").scrollIntoView({ behavior: "smooth" });
      orderOutfit.focus({ preventScroll: true });
    }
  });
});

detailOrderLink.addEventListener("click", () => {
  const option = Array.from(orderOutfit.options).find((item) => item.value === detailOrderLink.dataset.outfit);
  if (option) {
    orderOutfit.value = option.value;
    updateOrderTotal();
  }
  detailModal.close();
});

function setFieldError(field, message) {
  const wrapper = field.closest(".form-field");
  const error = wrapper.querySelector(".error-message");
  wrapper.classList.toggle("invalid", Boolean(message));
  field.setAttribute("aria-invalid", message ? "true" : "false");
  error.textContent = message;
}

function validateField(field) {
  const label = field.labels && field.labels[0] ? field.labels[0].textContent : "This field";
  let message = "";

  if (field.required && !field.value.trim()) {
    message = `${label} is required.`;
  } else if (field.type === "email" && field.value && !field.validity.valid) {
    message = "Enter a valid email address.";
  } else if (field.type === "tel" && field.value) {
    const digits = field.value.replace(/\D/g, "");
    if (digits.length < 7) message = "Enter a valid phone number.";
  } else if (field.type === "number" && field.value !== "" && Number(field.value) < Number(field.min || 0)) {
    message = `Enter at least ${field.min || 0}.`;
  } else if (field.type === "date" && field.value) {
    const selected = new Date(`${field.value}T00:00:00`);
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    if (selected < today) message = "Choose a future date.";
  }

  setFieldError(field, message);
  return !message;
}

function setupForm(formId, successMessage) {
  const form = document.querySelector(formId);
  const fields = Array.from(form.querySelectorAll("input[required], select[required], textarea[required], input[type='email'], input[type='number']"));
  const status = form.querySelector(".form-status");

  fields.forEach((field) => {
    field.addEventListener("blur", () => validateField(field));
    field.addEventListener("input", () => {
      if (field.closest(".form-field").classList.contains("invalid")) validateField(field);
    });
  });

  form.addEventListener("submit", (event) => {
    event.preventDefault();
    const valid = fields.map(validateField).every(Boolean);

    if (!valid) {
      status.textContent = "Please correct the highlighted fields.";
      const firstInvalid = form.querySelector("[aria-invalid='true']");
      if (firstInvalid) firstInvalid.focus();
      return;
    }

    status.textContent = successMessage;
    showToast("Request prepared. This demo does not send or store your information.");
  });
}

setupForm("#appointment-form", "Appointment request completed in this page. Confirmation and delivery require a connected form or backend service.");
setupForm("#quote-form", "Quote request completed in this page. A backend or form service is required to receive it.");
setupForm("#order-form", "Order request completed in this page. No payment was processed and no order was stored.");

const appointmentDate = document.querySelector("#appointment-date");
const today = new Date();
const localToday = new Date(today.getTime() - today.getTimezoneOffset() * 60000).toISOString().split("T")[0];
appointmentDate.min = localToday;

const whatsappLink = document.querySelector("#whatsapp-link");
if (WHATSAPP_NUMBER) {
  whatsappLink.href = `https://wa.me/${WHATSAPP_NUMBER}`;
} else {
  whatsappLink.href = "https://wa.me/";
  whatsappLink.title = "Configure the WhatsApp number in js/script.js";
}

function showToast(message) {
  const toast = document.querySelector("#toast");
  toast.textContent = message;
  toast.classList.add("show");
  window.clearTimeout(showToast.timeout);
  showToast.timeout = window.setTimeout(() => toast.classList.remove("show"), 4200);
}

updateOrderTotal();
document.querySelector("#year").textContent = new Date().getFullYear();
