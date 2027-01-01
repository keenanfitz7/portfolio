const photoCards = [...document.querySelectorAll(".photo-card")];
const heroImage = document.querySelector("#hero-image");
const heroButton = document.querySelector(".hero-button");
const lightbox = document.querySelector(".lightbox");
const lightboxImage = document.querySelector(".lightbox-image");
const featuredPhotos = ["images/Travel/116-KSF05914%20Medium.jpeg","images/Travel/141-KSF06190%20Medium.jpeg","images/Travel/187-KSF06590%20Medium.jpeg","images/Travel/25-KSF09146%20Medium.jpeg","images/Travel/KSF-20220709-1%20Medium.jpeg","images/Travel/KSF-20230707-36%20Medium.jpeg","images/Travel/KSF-20240121-51%20Medium.jpeg","images/Travel/KSF-20240121-59%20Medium.jpeg","images/Travel/KSF-20240121-78%20Medium.jpeg","images/Travel/KSF-20240316-57%20Medium.jpeg","images/Travel/KSF-20240316-69%20Medium.jpeg","images/Travel/KSF00009%20Medium.jpeg","images/Travel/KSF00025%20Medium.jpeg","images/Travel/KSF02373-orton%20Medium.jpeg","images/Travel/KSF02478-orton%20Medium.jpeg","images/Travel/KSF05287%20Medium.jpeg","images/Travel/KSF05399%20Medium.jpeg","images/Travel/KSF05471%20Medium.jpeg","images/Travel/KSF06995%20Medium.jpeg","images/Travel/KSF07057%20Medium.jpeg","images/Travel/KSF07192-Edit-ORTON%20Medium.jpeg","images/Travel/KSF07232-Edit-ORTON%20Medium.jpeg","images/Travel/KSF07327-Edit-ORTON%20Medium.jpeg","images/Travel/KSF07336%20Medium.jpeg","images/Travel/KSF07372-Edit-FOCUS-STACK%20Medium.jpeg","images/Travel/KSF07516-Edit-ORTON%20Medium.jpeg","images/Travel/KSF07583-Edit-ORTON%20Medium.jpeg","images/Travel/KSF08220edited%20Medium.jpeg","images/Travel/KSF08284-Edit%20Medium.jpeg","images/Travel/KSF08343%20Medium.jpeg","images/Travel/KSF08414%20Medium.jpeg","images/Travel/KSF08496%20Medium.jpeg","images/Travel/KSF08522-Edit%20FOCUS%20STACK%20ORTON%20Medium.jpeg","images/Travel/KSF08554-Edit-orton%20Medium.jpeg","images/Travel/KSF08557%20Medium.jpeg","images/Travel/KSF08573-Edit-orton%20Medium.jpeg","images/Travel/KSF08708%20Medium.jpeg","images/Travel/KSF08808%20Medium.jpeg","images/Travel/KSF08811%20Medium.jpeg","images/Travel/KSF08884%20Medium.jpeg","images/Travel/KSF08950-Edit-ORTON-FOCUS%20STACK%20Medium.jpeg","images/Travel/KSF08964-Edit-ORTON%20Medium.jpeg","images/Travel/KSF08994-Edit-ORTON-2%20Medium.jpeg","images/Travel/KSF09079-Edit-ORTON%20Medium.jpeg","images/Travel/KSF09315%20Medium.jpeg","images/Travel/KSF09354%20Medium.jpeg","images/Travel/KSF09428-Edit%20Medium.jpeg","images/Travel/KSF09471-Edit%20Focus%20Stack-Edit%20ORTON%20Medium.jpeg","images/Travel/KSF09563%20Medium.jpeg","images/Travel/KSF09586%20Medium.jpeg","images/Travel/KSF09903%20Medium.jpeg","images/Travel/Orton%20Effect%20Medium.jpeg","images/Travel/orton%20effectnyc%20Medium.jpeg","images/Food/Big%20Buns%20(BB)%202.18.25%20Shoot%20-%20KSF-18%20Medium.jpeg","images/Food/Big%20Buns%20(BB)%202.18.25%20Shoot%20-%20KSF-23%20Medium.jpeg","images/Food/Big%20Buns%20(BB)%202.18.25%20Shoot%20-%20KSF-30%20Medium.jpeg","images/Food/KSF00671-Edit%20Medium.jpeg","images/Food/KSF00745%20Medium.jpeg","images/Food/KSF01030-Export%20to%20SSD-2%20Medium.jpeg","images/Food/KSF01130-Export%20to%20HD-2%20Medium.jpeg","images/Food/KSF02560%20Medium.jpeg","images/Food/KSF02612%20Medium.jpeg","images/Food/KSF02699%20Medium.jpeg","images/Food/KSF02971%20Medium.jpeg","images/Food/KSF03276-Edit-Export%20to%20SSD-2%20Medium.jpeg","images/Food/KSF04874%20Medium.jpeg","images/Food/Wiseguy%20Pizza%203.25.25%20Shoot%20-02055%20Medium.jpeg","images/Food/Wiseguy%20Pizza%203.25.25%20Shoot%20-02136%20Medium.jpeg","images/Food/chocolate-%20Medium.jpeg","images/Food/cocktail%204X5%20Medium.jpeg","images/Food/focus%20stack-%20Medium.jpeg","images/Food/focus%20stack-%20copy%20Medium.jpeg","images/Food/glow%20Medium.jpeg","images/Food/pour1-Edit-Export%20to%20SSD-2%20Medium.jpeg"];
const randomMat = (min = 14, max = 34) => Math.round(min + Math.random() * (max - min));
if (heroImage && heroButton && featuredPhotos.length) {
  let currentPhoto = "";
  let changeToken = 0;
  const setAccentFromPhoto = (image) => {
    try {
      const canvas = document.createElement("canvas");
      canvas.width = 56;
      canvas.height = 56;
      const context = canvas.getContext("2d", { willReadFrequently: true });
      context.drawImage(image, 0, 0, canvas.width, canvas.height);
      const pixels = context.getImageData(0, 0, canvas.width, canvas.height).data;
      const hueBins = new Float32Array(24);
      let chromaWeight = 0, red = 0, green = 0, blue = 0, pixelCount = 0;
      for (let i = 0; i < pixels.length; i += 4) {
        const r = pixels[i] / 255, g = pixels[i + 1] / 255, b = pixels[i + 2] / 255;
        const max = Math.max(r, g, b), min = Math.min(r, g, b), delta = max - min;
        const lightness = (max + min) / 2;
        let hue = 0;
        if (delta) {
          if (max === r) hue = ((g - b) / delta) % 6;
          else if (max === g) hue = (b - r) / delta + 2;
          else hue = (r - g) / delta + 4;
          hue = (hue * 60 + 360) % 360;
        }
        const saturation = delta / (1 - Math.abs(2 * lightness - 1) || 1);
        if (saturation > .16 && lightness > .12 && lightness < .86) {
          hueBins[Math.floor(hue / 15) % 24] += saturation * (1 - Math.abs(lightness - .48) * .65);
          chromaWeight += saturation;
        }
        red += r; green += g; blue += b; pixelCount++;
      }
      const strongestBin = hueBins.indexOf(Math.max(...hueBins));
      let color;
      let shadowTint = "#302b25";
      if (chromaWeight > 0.7 && hueBins[strongestBin] > 0) {
        const hue = strongestBin * 15 + 7.5;
        color = `hsl(${hue} 48% 35%)`;
        shadowTint = `hsl(${hue} 18% 22%)`;
      } else {
        const r = Math.round((red / pixelCount) * 255), g = Math.round((green / pixelCount) * 255), b = Math.round((blue / pixelCount) * 255);
        const scale = 0.48 / Math.max(.01, (0.2126 * r + 0.7152 * g + 0.0722 * b) / 255);
        color = `rgb(${Math.min(255,Math.round(r*scale))} ${Math.min(255,Math.round(g*scale))} ${Math.min(255,Math.round(b*scale))})`;
      }
      document.documentElement.style.setProperty("--hero-accent", color);
      document.documentElement.style.setProperty("--hero-shadow-tint", shadowTint);
    } catch {
      document.documentElement.style.setProperty("--hero-accent", "#76553b");
      document.documentElement.style.setProperty("--hero-shadow-tint", "#302b25");
    }
  };
  const showRandomPhoto = (fade = false) => {
    const choices = featuredPhotos.filter((src) => src !== currentPhoto);
    const nextPhoto = choices[Math.floor(Math.random() * choices.length)] || featuredPhotos[0];
    currentPhoto = nextPhoto;
    const token = ++changeToken;
    const nextImage = new Image();
    nextImage.onload = () => {
      if (token !== changeToken) return;
      heroImage.parentElement.style.setProperty("--mat-size", randomMat(16, 38) + "px");
      if (!fade) {
        heroImage.src = nextPhoto;
        setAccentFromPhoto(nextImage);
        return;
      }
      heroImage.classList.add("is-fading");
      window.setTimeout(() => {
        if (token !== changeToken) return;
        heroImage.src = nextPhoto;
        setAccentFromPhoto(nextImage);
        requestAnimationFrame(() => heroImage.classList.remove("is-fading"));
      }, 380);
    };
    nextImage.onerror = () => {
      if (!currentPhoto) document.documentElement.style.setProperty("--hero-accent", "#76553b");
    };
    nextImage.src = nextPhoto;
  };
  showRandomPhoto();
  heroButton.addEventListener("click", () => showRandomPhoto(true));
  const heroFrame = heroButton.querySelector(".hero-frame");
  heroButton.addEventListener("pointermove", (event) => {
    const rect = heroFrame.getBoundingClientRect();
    const x = (event.clientX - rect.left) / rect.width - .5;
    const y = (event.clientY - rect.top) / rect.height - .5;
    heroFrame.style.setProperty("--shadow-x", (x * -12).toFixed(1) + "px");
    heroFrame.style.setProperty("--shadow-y", (y * -10).toFixed(1) + "px");
  });
  heroButton.addEventListener("pointerleave", () => {
    heroFrame.style.setProperty("--shadow-x", "0px");
    heroFrame.style.setProperty("--shadow-y", "0px");
  });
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