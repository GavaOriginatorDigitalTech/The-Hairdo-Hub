const menu = document.querySelector(".menu");
const nav = document.querySelector(".nav");

if (menu && nav) {
  const closeMenu = () => {
    nav.classList.remove("open");
    menu.setAttribute("aria-expanded", "false");
    menu.setAttribute("aria-label", "Open menu");
  };

  menu.addEventListener("click", () => {
    const isOpen = nav.classList.toggle("open");
    menu.setAttribute("aria-expanded", String(isOpen));
    menu.setAttribute("aria-label", isOpen ? "Close menu" : "Open menu");
  });

  nav.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", closeMenu);
  });

  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape") closeMenu();
  });

  window.addEventListener("resize", () => {
    if (window.innerWidth > 680) closeMenu();
  });
}

const year = document.querySelector("#year");
if (year) year.textContent = new Date().getFullYear();


// Gentle scroll reveals for the page's editorial headings and image-led cards.
(() => {
  const headings = document.querySelectorAll(
    ".hero h1, .section-top h2, .about-copy h2, .contact-inner h2"
  );
  const items = document.querySelectorAll(
    ".wave-card, .style-card, .service-row, .faq-grid details"
  );

  headings.forEach((heading) => heading.classList.add("motion-heading"));
  items.forEach((item, index) => {
    item.classList.add("motion-item");
    item.style.setProperty("--motion-delay", `${(index % 4) * 85}ms`);
  });

  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
    headings.forEach((el) => el.classList.add("is-visible"));
    items.forEach((el) => el.classList.add("is-visible"));
    return;
  }

  if (!("IntersectionObserver" in window)) {
    headings.forEach((el) => el.classList.add("is-visible"));
    items.forEach((el) => el.classList.add("is-visible"));
    return;
  }

  const revealObserver = new IntersectionObserver((entries, observer) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) return;
      entry.target.classList.add("is-visible");
      observer.unobserve(entry.target);
    });
  }, { threshold: 0.14, rootMargin: "0px 0px -45px 0px" });

  [...headings, ...items].forEach((el) => revealObserver.observe(el));
})();


// Send appointment details to the salon through WhatsApp.
// This is a request only; the salon must confirm the appointment.
(() => {
  const form = document.querySelector("#booking-form");
  if (!form) return;
  const dateInput = form.querySelector("#booking-date");
  const today = new Date();
  const localToday = new Date(today.getTime() - today.getTimezoneOffset() * 60000).toISOString().slice(0, 10);
  dateInput.min = localToday;

  form.addEventListener("submit", (event) => {
    event.preventDefault();
    if (!form.reportValidity()) return;
    const data = new FormData(form);
    const details = [
      "Hello Mmabatho Hairdo Hub, I would like to request an appointment.",
      "",
      "Name: " + data.get("name"),
      "WhatsApp number: " + data.get("phone"),
      "Service: " + data.get("service"),
      "Preferred date: " + data.get("date"),
      "Preferred time: " + data.get("time"),
      "Additional details: " + (data.get("notes") || "None"),
      "",
      "Please let me know if this time is available."
    ].join("\n");
    const whatsappUrl = "https://wa.me/27684770146?text=" + encodeURIComponent(details);
    window.open(whatsappUrl, "_blank", "noopener,noreferrer");
  });
})();
