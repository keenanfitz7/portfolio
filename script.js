const photoCards = [...document.querySelectorAll(".photo-card")];
const heroImage = document.querySelector("#hero-image");
const lightbox = document.querySelector(".lightbox");
const lightboxImage = document.querySelector(".lightbox-image");

if (photoCards.length && heroImage) {
  const featuredPhoto = photoCards[Math.floor(Math.random() * photoCards.length)];
  heroImage.src = featuredPhoto.dataset.full;
  heroImage.alt = "Featured photograph from the " + featuredPhoto.closest(".exhibition").id + " exhibition";
}

photoCards.forEach((card) => {
  card.addEventListener("click", () => {
    lightboxImage.src = card.dataset.full;
    lightboxImage.alt = card.querySelector("img").alt;
    lightbox.showModal();
  });
});

document.querySelector(".lightbox-close").addEventListener("click", () => lightbox.close());
lightbox.addEventListener("click", (event) => {
  if (event.target === lightbox) lightbox.close();
});
lightbox.addEventListener("close", () => lightboxImage.removeAttribute("src"));
