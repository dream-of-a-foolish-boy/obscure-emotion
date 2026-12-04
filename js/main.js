const gallery = document.getElementById("gallery");
const imageEntries = entries.filter(entry => entry.type === "image");
const lightbox = document.getElementById("lightbox");
const lightboxImage = document.getElementById("lightbox-image");
const lightboxCaption = document.getElementById("lightbox-caption");
let currentImageIndex = 0;

entries.forEach((entry, index) => {
  if (entry.type === "writing") {
    const card = document.createElement("article");
    card.className = "writing-card";
    const label = document.createElement("p"); label.className = "writing-label"; label.textContent = "A WRITING";
    const title = document.createElement("h2"); title.textContent = entry.title;
    const excerpt = document.createElement("p"); excerpt.className = "writing-excerpt"; excerpt.textContent = entry.excerpt;
    const footer = document.createElement("div"); footer.className = "writing-card-footer";
    const date = document.createElement("span"); date.textContent = entry.date || "";
    const link = document.createElement("a"); link.href = `writing.html?id=${encodeURIComponent(entry.id)}`; link.textContent = "READ THE PIECE ↗";
    footer.append(date, link); card.append(label, title, excerpt, footer); gallery.append(card);
  } else if (entry.type === "image") {
    const figure = document.createElement("figure"); figure.className = "gallery-item";
    const image = document.createElement("img"); image.src = entry.src; image.alt = entry.title || "Untitled photograph";
    image.loading = index < 2 ? "eager" : "lazy"; image.decoding = "async";
    const caption = document.createElement("figcaption");
    const title = document.createElement("span"); title.textContent = entry.title || "Untitled";
    const date = document.createElement("span"); date.textContent = entry.date || "";
    caption.append(title, date); figure.append(image, caption);
    figure.addEventListener("click", () => openLightbox(imageEntries.indexOf(entry))); gallery.append(figure);
  }
  else if (entry.type === "fragment") {
    const card = document.createElement("article");
    card.className = "fragment-card";

    const image = document.createElement("img");
    image.src = entry.src;
    image.alt = entry.title || "Photograph";
    image.loading = "lazy";
    image.decoding = "async";

    const content = document.createElement("div");
    content.className = "fragment-content";

    const label = document.createElement("p");
    label.className = "writing-label";
    label.textContent = "A FRAGMENT";

    const title = document.createElement("h2");
    title.textContent = entry.title;

    const excerpt = document.createElement("p");
    excerpt.className = "writing-excerpt";
    excerpt.textContent = entry.excerpt;

    const footer = document.createElement("div");
    footer.className = "writing-card-footer";

    const date = document.createElement("span");
    date.textContent = entry.date || "";

    const link = document.createElement("a");
    link.href = `writing.html?id=${encodeURIComponent(entry.id)}`;
    link.textContent = "READ THE PIECE ↗";

    footer.append(date, link);
    content.append(label, title, excerpt, footer);
    card.append(image, content);
    gallery.append(card);
  }
});
document.getElementById("entry-count").textContent = `${String(entries.length).padStart(2, "0")} FRAGMENTS`;
document.getElementById("year").textContent = new Date().getFullYear();
function openLightbox(index) {
  currentImageIndex = index; const photo = imageEntries[currentImageIndex];
  lightboxImage.src = photo.src; lightboxImage.alt = photo.title || "Untitled photograph";
  lightboxCaption.textContent = [photo.title, photo.date].filter(Boolean).join("  ·  ");
  lightbox.classList.add("open"); lightbox.setAttribute("aria-hidden", "false");
  document.body.style.overflow = "hidden"; document.getElementById("lightbox-close").focus();
}
function closeLightbox() { lightbox.classList.remove("open"); lightbox.setAttribute("aria-hidden", "true"); document.body.style.overflow = ""; }
function moveLightbox(step) { openLightbox((currentImageIndex + step + imageEntries.length) % imageEntries.length); }
document.getElementById("lightbox-close").addEventListener("click", closeLightbox);
document.getElementById("lightbox-prev").addEventListener("click", () => moveLightbox(-1));
document.getElementById("lightbox-next").addEventListener("click", () => moveLightbox(1));
lightbox.addEventListener("click", event => { if (event.target === lightbox) closeLightbox(); });
document.addEventListener("keydown", event => { if (!lightbox.classList.contains("open")) return; if (event.key === "Escape") closeLightbox(); if (event.key === "ArrowLeft") moveLightbox(-1); if (event.key === "ArrowRight") moveLightbox(1); });
