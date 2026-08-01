const WHATSAPP_NUMBER = "2348012345678";

document.documentElement.classList.add("js");

const menuToggle = document.getElementById("menuToggle");
const nav = document.getElementById("nav");

function closeNav() {
  nav.classList.remove("open");
  menuToggle.classList.remove("open");
  menuToggle.setAttribute("aria-expanded", "false");
}

menuToggle.addEventListener("click", () => {
  const open = nav.classList.toggle("open");
  menuToggle.classList.toggle("open", open);
  menuToggle.setAttribute("aria-expanded", open);
});

nav.querySelectorAll("a").forEach((link) => link.addEventListener("click", closeNav));

document.querySelectorAll(".faq-question").forEach((btn) => {
  btn.addEventListener("click", () => {
    const item = btn.closest(".faq-item");
    const answer = item.querySelector(".faq-answer");
    const isOpen = item.classList.contains("open");

    item.classList.toggle("open", !isOpen);
    btn.setAttribute("aria-expanded", !isOpen);
    answer.style.maxHeight = !isOpen ? answer.scrollHeight + "px" : "0px";
  });
});

const modal = document.getElementById("bookingModal");
const openButtons = document.querySelectorAll(".open-booking");

function openModal() {
  modal.classList.add("show");
  modal.setAttribute("aria-hidden", "false");
  document.body.style.overflow = "hidden";
  const first = modal.querySelector("input");
  if (first) first.focus();
}

function closeModal() {
  modal.classList.remove("show");
  modal.setAttribute("aria-hidden", "true");
  document.body.style.overflow = "";
}

openButtons.forEach((btn) =>
  btn.addEventListener("click", (e) => {
    e.preventDefault();
    openModal();
  })
);

modal.querySelectorAll("[data-close]").forEach((el) =>
  el.addEventListener("click", closeModal)
);

document.addEventListener("keydown", (e) => {
  if (e.key === "Escape") {
    closeModal();
    closeNav();
  }
});

function buildWhatsAppMessage(form) {
  const f = form.elements;
  return [
    "Hello FreshSpace Cleaning! I'd like to request a quote.",
    "",
    "Name: " + (f.name.value || "").trim(),
    "Phone / WhatsApp: " + (f.phone.value || "").trim(),
    "Property type: " + (f.type.value || ""),
    "Service needed: " + (f.service.value || ""),
    "Preferred date: " + (f.date.value || "Flexible"),
    "",
    "Notes: " + ((f.notes.value || "").trim() || "—"),
  ].join("\n");
}

document.querySelectorAll(".booking-form").forEach((form) => {
  form.addEventListener("submit", (e) => {
    e.preventDefault();
    const msg = buildWhatsAppMessage(form);
    window.open(
      "https://wa.me/" + WHATSAPP_NUMBER + "?text=" + encodeURIComponent(msg),
      "_blank",
      "noopener"
    );
    closeModal();
    form.reset();
  });
});

document.getElementById("year").textContent = new Date().getFullYear();

const revealEls = document.querySelectorAll(".reveal");
if ("IntersectionObserver" in window) {
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("visible");
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.12, rootMargin: "0px 0px -40px 0px" }
  );
  revealEls.forEach((el) => observer.observe(el));
} else {
  revealEls.forEach((el) => el.classList.add("visible"));
}
