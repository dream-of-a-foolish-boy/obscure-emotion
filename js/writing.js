
const params = new URLSearchParams(window.location.search);
const id = params.get("id");

const entry = entries.find(item =>
  (item.type === "writing" || item.type === "fragment") &&
  item.id === id
);

document.getElementById("year").textContent = new Date().getFullYear();

if (entry) {
  document.title = `${entry.title} — The Obscure Emotion of Almost Being Alive`;

  document.getElementById("writing-title").textContent = entry.title;
  document.getElementById("writing-date").textContent = entry.date || "";

  // Show the photograph for a combined fragment.
  if (entry.type === "fragment" && entry.src) {
    const image = document.createElement("img");
    image.src = entry.src;
    image.alt = entry.title || "Photograph accompanying this fragment";
    image.className = "fragment-image";
    image.loading = "eager";
    image.decoding = "async";

    const body = document.getElementById("writing-body");
    body.parentNode.insertBefore(image, body);
  }

  // Render the complete writing.
  const body = document.getElementById("writing-body");

  entry.body.split(/\n\s*\n/).forEach(paragraph => {
    const p = document.createElement("p");
    p.textContent = paragraph.trim();
    body.append(p);
  });

} else {
  document.getElementById("writing-title").textContent = "This piece isn't here.";
  document.getElementById("writing-date").textContent = "";

  document.getElementById("writing-body").textContent =
    "It may have been moved or removed from the collection.";
}
