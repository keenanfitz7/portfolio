const photoCards = [...document.querySelectorAll(".photo-card")];
const heroImage = document.querySelector("#hero-image");
const heroButton = document.querySelector(".hero-button");
const lightbox = document.querySelector(".lightbox");
const lightboxImage = document.querySelector(".lightbox-image");
const featuredPhotos = ["images/Travel/116-KSF05914%20Medium.jpeg","images/Travel/141-KSF06190%20Medium.jpeg","images/Travel/187-KSF06590%20Medium.jpeg","images/Travel/25-KSF09146%20Medium.jpeg","images/Travel/KSF-20220709-1%20Medium.jpeg","images/Travel/KSF-20230707-36%20Medium.jpeg","images/Travel/KSF-20240121-51%20Medium.jpeg","images/Travel/KSF-20240121-59%20Medium.jpeg","images/Travel/KSF-20240121-78%20Medium.jpeg","images/Travel/KSF-20240316-57%20Medium.jpeg","images/Travel/KSF-20240316-69%20Medium.jpeg","images/Travel/KSF00009%20Medium.jpeg","images/Travel/KSF00025%20Medium.jpeg","images/Travel/KSF02373-orton%20Medium.jpeg","images/Travel/KSF02478-orton%20Medium.jpeg","images/Travel/KSF05287%20Medium.jpeg","images/Travel/KSF05399%20Medium.jpeg","images/Travel/KSF05471%20Medium.jpeg","images/Travel/KSF06995%20Medium.jpeg","images/Travel/KSF07057%20Medium.jpeg","images/Travel/KSF07192-Edit-ORTON%20Medium.jpeg","images/Travel/KSF07232-Edit-ORTON%20Medium.jpeg","images/Travel/KSF07327-Edit-ORTON%20Medium.jpeg","images/Travel/KSF07336%20Medium.jpeg","images/Travel/KSF07372-Edit-FOCUS-STACK%20Medium.jpeg","images/Travel/KSF07516-Edit-ORTON%20Medium.jpeg","images/Travel/KSF07583-Edit-ORTON%20Medium.jpeg","images/Travel/KSF08220edited%20Medium.jpeg","images/Travel/KSF08284-Edit%20Medium.jpeg","images/Travel/KSF08343%20Medium.jpeg","images/Travel/KSF08414%20Medium.jpeg","images/Travel/KSF08496%20Medium.jpeg","images/Travel/KSF08522-Edit%20FOCUS%20STACK%20ORTON%20Medium.jpeg","images/Travel/KSF08554-Edit-orton%20Medium.jpeg","images/Travel/KSF08557%20Medium.jpeg","images/Travel/KSF08573-Edit-orton%20Medium.jpeg","images/Travel/KSF08708%20Medium.jpeg","images/Travel/KSF08808%20Medium.jpeg","images/Travel/KSF08811%20Medium.jpeg","images/Travel/KSF08884%20Medium.jpeg","images/Travel/KSF08950-Edit-ORTON-FOCUS%20STACK%20Medium.jpeg","images/Travel/KSF08964-Edit-ORTON%20Medium.jpeg","images/Travel/KSF08994-Edit-ORTON-2%20Medium.jpeg","images/Travel/KSF09079-Edit-ORTON%20Medium.jpeg","images/Travel/KSF09315%20Medium.jpeg","images/Travel/KSF09354%20Medium.jpeg","images/Travel/KSF09428-Edit%20Medium.jpeg","images/Travel/KSF09471-Edit%20Focus%20Stack-Edit%20ORTON%20Medium.jpeg","images/Travel/KSF09563%20Medium.jpeg","images/Travel/KSF09586%20Medium.jpeg","images/Travel/KSF09903%20Medium.jpeg","images/Travel/Orton%20Effect%20Medium.jpeg","images/Travel/orton%20effectnyc%20Medium.jpeg","images/Food/Big%20Buns%20(BB)%202.18.25%20Shoot%20-%20KSF-18%20Medium.jpeg","images/Food/Big%20Buns%20(BB)%202.18.25%20Shoot%20-%20KSF-23%20Medium.jpeg","images/Food/Big%20Buns%20(BB)%202.18.25%20Shoot%20-%20KSF-30%20Medium.jpeg","images/Food/KSF00671-Edit%20Medium.jpeg","images/Food/KSF00745%20Medium.jpeg","images/Food/KSF01030-Export%20to%20SSD-2%20Medium.jpeg","images/Food/KSF01130-Export%20to%20HD-2%20Medium.jpeg","images/Food/KSF02560%20Medium.jpeg","images/Food/KSF02612%20Medium.jpeg","images/Food/KSF02699%20Medium.jpeg","images/Food/KSF02971%20Medium.jpeg","images/Food/KSF03276-Edit-Export%20to%20SSD-2%20Medium.jpeg","images/Food/KSF04874%20Medium.jpeg","images/Food/Wiseguy%20Pizza%203.25.25%20Shoot%20-02055%20Medium.jpeg","images/Food/Wiseguy%20Pizza%203.25.25%20Shoot%20-02136%20Medium.jpeg","images/Food/chocolate-%20Medium.jpeg","images/Food/cocktail%204X5%20Medium.jpeg","images/Food/focus%20stack-%20Medium.jpeg","images/Food/focus%20stack-%20copy%20Medium.jpeg","images/Food/glow%20Medium.jpeg","images/Food/pour1-Edit-Export%20to%20SSD-2%20Medium.jpeg"];
const randomMat = (min = 14, max = 34) => Math.round(min + Math.random() * (max - min));
if (heroImage && heroButton && featuredPhotos.length) {
  let currentPhoto = "";
  const showRandomPhoto = (fade = false) => {
    const choices = featuredPhotos.filter((src) => src !== currentPhoto);
    const nextPhoto = choices[Math.floor(Math.random() * choices.length)] || featuredPhotos[0];
    currentPhoto = nextPhoto;
    heroImage.parentElement.style.setProperty("--mat-size", randomMat(16, 38) + "px");
    if (!fade) { heroImage.src = nextPhoto; return; }
    heroImage.classList.add("is-fading");
    window.setTimeout(() => { heroImage.src = nextPhoto; heroImage.classList.remove("is-fading"); }, 180);
  };
  showRandomPhoto();
  heroButton.addEventListener("click", () => showRandomPhoto(true));
}
photoCards.forEach((card) => {
  card.querySelector(".mat").style.setProperty("--mat-size", randomMat(10, 22) + "px");
  card.addEventListener("click", () => {
    if (!lightbox || !lightboxImage) return;
    lightboxImage.src = card.dataset.full;
    lightboxImage.alt = card.querySelector("img").alt;
    lightboxImage.style.setProperty("--mat-size", randomMat(16, 38) + "px");
    lightbox.showModal();
  });
});
if (lightbox && lightboxImage) {
  document.querySelector(".lightbox-close").addEventListener("click", () => lightbox.close());
  lightbox.addEventListener("click", (event) => { if (event.target === lightbox) lightbox.close(); });
  lightbox.addEventListener("close", () => lightboxImage.removeAttribute("src"));
}