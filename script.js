const photoCards = [...document.querySelectorAll(".photo-card")];
const heroImage = document.querySelector("#hero-image");
const heroButton = document.querySelector(".hero-button");
const heroLocation = document.querySelector("#hero-location");
const lightbox = document.querySelector(".lightbox");
const lightboxImage = document.querySelector(".lightbox-image");
const categoryPicker = document.querySelector(".category-picker");
if (categoryPicker) {
  const categorySummary = categoryPicker.querySelector("summary");
  const categoryLinks = [...categoryPicker.querySelectorAll(".category-nav a")];
  const exhibitions = [...document.querySelectorAll(".exhibition")];
  categoryLinks.forEach((link) => link.addEventListener("click", (event) => {
    event.preventDefault();
    const selectedId = link.getAttribute("href").slice(1);
    exhibitions.forEach((section) => {
      const active = section.id === selectedId;
      section.classList.toggle("is-active", active);
      section.setAttribute("aria-hidden", String(!active));
    });
    categoryLinks.forEach((item) => {
      if (item === link) item.setAttribute("aria-current", "true");
      else item.removeAttribute("aria-current");
    });
    categorySummary.textContent = link.querySelector("span").textContent;
    categoryPicker.open = false;
  }));
}
const featuredPhotos = ["images/Travel/Abu--Dhabi---United--Arab--Emirates1.jpeg","images/Travel/Abu--Dhabi---United--Arab--Emirates2.jpeg","images/Travel/Abu--Dhabi---United--Arab--Emirates3.jpeg","images/Travel/Annecy---France1.jpeg","images/Travel/Annecy---France2.jpeg","images/Travel/Bangkok---Thailand.jpeg","images/Travel/Cabo---Mexico.jpeg","images/Travel/Chicago---Illinois1.jpeg","images/Travel/Chicago---Illinois2.jpeg","images/Travel/Copenhagen---Denmark1.jpeg","images/Travel/Copenhagen---Denmark2.jpeg","images/Travel/Copenhagen---Denmark3.jpeg","images/Travel/Evian---France1.jpeg","images/Travel/Evian---France2.jpeg","images/Travel/Glacier--National--Park1.jpeg","images/Travel/Glacier--National--Park2.jpeg","images/Travel/Glacier--National--Park3.jpeg","images/Travel/Grand--Tetons--National--Park1.jpeg","images/Travel/Grand--Tetons--National--Park2.jpeg","images/Travel/Grand--Tetons--National--Park3.jpeg","images/Travel/Gudvangen---Norway1.jpeg","images/Travel/Gudvangen---Norway2.jpeg","images/Travel/Gudvangen---Norway3.jpeg","images/Travel/Indianapolis---Indiana.jpeg","images/Travel/Jackson--Hole---Wyoming.jpeg","images/Travel/London---Great--Britain1.jpeg","images/Travel/London---Great--Britain2.jpeg","images/Travel/Naxos---Greece1.jpeg","images/Travel/Naxos---Greece2.jpeg","images/Travel/New--York--City---New--York.jpeg","images/Travel/New--York--City---New--York1.jpeg","images/Travel/New--York--City---New--York2.jpeg","images/Travel/New--York--City---New--York3.jpeg","images/Travel/New--York--City---New--York4.jpeg","images/Travel/Santorini---Greece1.jpeg","images/Travel/Santorini---Greece2.jpeg","images/Travel/Santorini---Greece3.jpeg","images/Travel/Santorini---Greece4.jpeg","images/Travel/Santorini---Greece5.jpeg","images/Travel/Seattle---Washington1.jpeg","images/Travel/Seattle---Washington2.jpeg","images/Travel/Thonon--Les--Bains---France.jpeg","images/Travel/Voss---Norway.jpeg","images/Travel/Washington--D-C-1.jpeg","images/Travel/Washington--D-C-2.jpeg","images/Travel/Washington--D-C-3.jpeg","images/Travel/Washington--D-C-4.jpeg","images/Travel/Washington--D-C-5.jpeg","images/Travel/Washington--D-C-6.jpeg","images/Travel/Yellowstone--National--Park1.jpeg","images/Travel/Yellowstone--National--Park2.jpeg","images/Travel/Yvoire---France1.jpeg","images/Travel/Yvoire---France2.jpeg"];
const randomMat = (min = 14, max = 34) => Math.round(min + Math.random() * (max - min));
const locationFromPhoto = (path) => decodeURIComponent(path.split("/").pop()).replace(/\.[^.]+$/, "").replace(/\d+$/, "").replace(/---/g, ", ").replace(/--/g, " ").replace(/-/g, ".").replace(/[.,\s]+$/, "");
if (heroImage && heroButton && featuredPhotos.length) {
  let currentPhoto = "";
  let changeToken = 0;
  const fitHeroImage = (source) => {
    if (!source.naturalWidth || !source.naturalHeight) return;
    const mobile = window.innerWidth <= 700;
    const matPadding = parseFloat(getComputedStyle(heroImage.parentElement).paddingLeft) || 22;
    const matMaxWidth = window.innerWidth * (mobile ? .94 : .92);
    const maxWidth = Math.min(1600, matMaxWidth - matPadding * 2);
    const maxHeight = window.innerHeight - (mobile ? 240 : 244);
    const scale = Math.min(maxWidth / source.naturalWidth, maxHeight / source.naturalHeight) * .9;
    heroImage.style.width = Math.round(source.naturalWidth * scale) + "px";
    heroImage.style.height = Math.round(source.naturalHeight * scale) + "px";
  };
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
        fitHeroImage(nextImage);
        fitHeroImage(nextImage);
        heroImage.src = nextPhoto;
        if (heroLocation) heroLocation.textContent = locationFromPhoto(nextPhoto);
        setAccentFromPhoto(nextImage);
        return;
      }
      heroImage.classList.add("is-fading");
      window.setTimeout(() => {
        if (token !== changeToken) return;
        heroImage.src = nextPhoto;
        if (heroLocation) heroLocation.textContent = locationFromPhoto(nextPhoto);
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
  window.addEventListener("resize", () => {
    if (heroImage.complete && heroImage.naturalWidth) fitHeroImage(heroImage);
  });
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
let activeCard = null;
let zoomAnimation = null;
let isClosingLightbox = false;
const lightboxFrame = document.querySelector(".lightbox-frame");
const lightboxMat = document.querySelector(".lightbox-mat");
const fitLightboxImage = () => {
  if (!lightboxImage?.naturalWidth || !lightboxMat || !lightboxFrame) return;
  const framePad = parseFloat(getComputedStyle(lightboxFrame).paddingLeft) || 14;
  const matPad = parseFloat(getComputedStyle(lightboxMat).paddingLeft) || 22;
  const maxImageWidth = Math.max(120, window.innerWidth * .94 - 2 * (framePad + matPad));
  const maxImageHeight = Math.max(120, window.innerHeight * .90 - 2 * (framePad + matPad));
  const scale = Math.min(1, maxImageWidth / lightboxImage.naturalWidth, maxImageHeight / lightboxImage.naturalHeight);
  lightboxImage.style.width = Math.round(lightboxImage.naturalWidth * scale) + "px";
  lightboxImage.style.height = Math.round(lightboxImage.naturalHeight * scale) + "px";
};
const closeLightbox = () => {
  if (!lightbox?.open) return;
  isClosingLightbox = true;
  if (zoomAnimation) {
    zoomAnimation.onfinish = () => {
      if (!isClosingLightbox) return;
      lightbox.close();
      zoomAnimation.cancel();
      zoomAnimation = null;
    };
    zoomAnimation.reverse();
  } else {
    lightbox.close();
  }
};
photoCards.forEach((card) => {
  card.querySelector(".mat").style.setProperty("--mat-size", randomMat(8, 34) + "px");
  card.addEventListener("click", async () => {
    if (!lightbox || !lightboxImage || !lightboxFrame || lightbox.open) return;
    activeCard = card;
    isClosingLightbox = false;
    lightboxImage.src = card.dataset.full;
    lightboxImage.alt = card.querySelector("img").alt;
    lightboxMat.style.setProperty("--mat-size", randomMat(16, 38) + "px");
    if (lightboxImage.decode) await lightboxImage.decode().catch(() => {});
    if (activeCard !== card) return;
    fitLightboxImage();
    lightbox.showModal();
    requestAnimationFrame(() => {
      const source = card.querySelector(".frame").getBoundingClientRect();
      const target = lightboxFrame.getBoundingClientRect();
      const scaleX = source.width / target.width;
      const scaleY = source.height / target.height;
      const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      zoomAnimation = lightboxFrame.animate([
        { transform: `translate(${source.left - target.left}px, ${source.top - target.top}px) scale(${scaleX}, ${scaleY})` },
        { transform: "translate(0, 0) scale(1, 1)" }
      ], { duration: reduceMotion ? 1 : 300, easing: "cubic-bezier(.2,.72,.18,1)", fill: "both" });
      zoomAnimation.onfinish = null;
    });
  });
});
if (lightbox && lightboxImage) {
  window.addEventListener("resize", () => { if (lightbox.open) fitLightboxImage(); });
  document.querySelector(".lightbox-close").addEventListener("click", closeLightbox);
  lightbox.addEventListener("click", (event) => { if (event.target === lightbox) closeLightbox(); });
  lightbox.addEventListener("cancel", (event) => { event.preventDefault(); closeLightbox(); });
  lightbox.addEventListener("close", () => {
    lightboxImage.removeAttribute("src");
    lightboxImage.style.removeProperty("width");
    lightboxImage.style.removeProperty("height");
    activeCard = null;
    isClosingLightbox = false;
  });
}
if (lightbox && lightboxImage) {
  document.querySelector(".lightbox-close").addEventListener("click", () => lightbox.close());
  lightbox.addEventListener("click", (event) => { if (event.target === lightbox) lightbox.close(); });
  lightbox.addEventListener("close", () => lightboxImage.removeAttribute("src"));
}
document.querySelectorAll(".project-visual-link").forEach((link) => {
  const visual = link.querySelector(".project-visual");
  if (!visual || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
  link.addEventListener("pointermove", (event) => {
    const rect = visual.getBoundingClientRect();
    const x = (event.clientX - rect.left) / rect.width - .5;
    const y = (event.clientY - rect.top) / rect.height - .5;
    visual.style.setProperty("--project-shadow-x", (x * -10).toFixed(1) + "px");
    visual.style.setProperty("--project-shadow-y", (y * -8).toFixed(1) + "px");
  });
  link.addEventListener("pointerleave", () => {
    visual.style.setProperty("--project-shadow-x", "0px");
    visual.style.setProperty("--project-shadow-y", "0px");
  });
});
