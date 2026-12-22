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


// Open hair-category photos in an accessible, full-size viewer.
(() => {
  const photoLinks = ".wave-image, .style-card-image";
  let lastTrigger = null;

  const viewer = document.createElement("div");
  viewer.className = "photo-viewer";
  viewer.setAttribute("role", "dialog");
  viewer.setAttribute("aria-modal", "true");
  viewer.setAttribute("aria-label", "Hair style photo");
  viewer.setAttribute("aria-hidden", "true");

  const panel = document.createElement("div");
  panel.className = "photo-viewer-panel";
  const close = document.createElement("button");
  close.className = "photo-viewer-close";
  close.type = "button";
  close.setAttribute("aria-label", "Close photo");
  close.textContent = "×";
  const image = document.createElement("img");
  image.className = "photo-viewer-image";
  const caption = document.createElement("div");
  caption.className = "photo-viewer-caption";
  const category = document.createElement("span");
  category.className = "photo-viewer-category";
  const heading = document.createElement("h2");
  heading.className = "photo-viewer-title";
  const hint = document.createElement("p");
  hint.textContent = "Inspiration photo · Ask the salon about availability";
  panel.append(close, image, caption);
  caption.append(category, heading, hint);
  viewer.append(panel);
  document.body.append(viewer);

  const closeViewer = () => {
    viewer.classList.remove("is-open");
    viewer.setAttribute("aria-hidden", "true");
    document.body.classList.remove("photo-viewer-open");
    image.removeAttribute("src");
    if (lastTrigger) lastTrigger.focus();
  };

  document.addEventListener("click", (event) => {
    const link = event.target.closest(photoLinks);
    if (!link) return;
    event.preventDefault();
    const card = link.closest(".wave-card, .style-card");
    const title = card?.querySelector("h3")?.textContent?.trim() || "Hair inspiration";
    const img = link.querySelector("img");
    if (!img) return;
    lastTrigger = link;
    image.src = img.currentSrc || img.src;
    image.alt = img.alt || title;
    category.textContent = card.classList.contains("wave-card") ? "HAIR COLLECTION" : "STYLE GALLERY";
    heading.textContent = title;
    viewer.classList.add("is-open");
    viewer.setAttribute("aria-hidden", "false");
    document.body.classList.add("photo-viewer-open");
    close.focus();
  });

  close.addEventListener("click", closeViewer);
  viewer.addEventListener("click", (event) => {
    if (event.target === viewer) closeViewer();
  });
  document.addEventListener("keydown", (event) => {
    if (!viewer.classList.contains("is-open")) return;
    if (event.key === "Escape") closeViewer();
    if (event.key === "Tab") {
      event.preventDefault();
      close.focus();
    }
  });
})();
