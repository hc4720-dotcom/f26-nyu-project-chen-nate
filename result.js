document.documentElement.classList.add("js");

const resultParams = new URLSearchParams(window.location.search);
const choices = {
  mood: NYC_BY_MOOD_LABELS.moods[resultParams.get("mood")] ? resultParams.get("mood") : "quiet",
  type: NYC_BY_MOOD_LABELS.types[resultParams.get("type")] ? resultParams.get("type") : "cafe",
  area: NYC_BY_MOOD_LABELS.areas[resultParams.get("area")] ? resultParams.get("area") : "midtown",
  place: resultParams.get("place") || null,
  avoid: resultParams.get("avoid") || null
};

const place = getNYCRecommendation(choices);
const baseChoices = { mood: choices.mood, type: choices.type, area: choices.area };
const currentQuery = new URLSearchParams({ ...baseChoices, place: place.id }).toString();
const nextQuery = new URLSearchParams({ ...baseChoices, avoid: place.id }).toString();

function renderTags(container) {
  container.replaceChildren();
  [place.moodLabel, place.typeLabel, place.areaLabel].forEach((label) => {
    const item = document.createElement("li");
    item.textContent = label;
    container.appendChild(item);
  });
}

function mapsSearchUrl() {
  return "https://www.google.com/maps/search/?api=1&query=" +
    encodeURIComponent(place.name + " " + place.neighborhood + " Manhattan");
}

function yelpSearchUrl() {
  return "https://www.yelp.com/search?find_desc=" +
    encodeURIComponent(place.name) +
    "&find_loc=" +
    encodeURIComponent(place.neighborhood + ", Manhattan, NY");
}

function blendSketchIntoPaper(image) {
  const applyTransparency = () => {
    if (!image.naturalWidth || image.dataset.paperBlended === "true") return;
    const canvas = document.createElement("canvas");
    canvas.width = image.naturalWidth;
    canvas.height = image.naturalHeight;
    const context = canvas.getContext("2d", { willReadFrequently: true });
    if (!context) return;
    context.drawImage(image, 0, 0);
    const pixels = context.getImageData(0, 0, canvas.width, canvas.height);

    for (let index = 0; index < pixels.data.length; index += 4) {
      const lightness = (pixels.data[index] + pixels.data[index + 1] + pixels.data[index + 2]) / 3;
      if (lightness <= 225) continue;
      const paperAlpha = Math.max(0, Math.min(1, (255 - lightness) / 30));
      pixels.data[index + 3] = Math.round(pixels.data[index + 3] * paperAlpha);
    }

    context.putImageData(pixels, 0, 0);
    image.dataset.paperBlended = "true";
    image.src = canvas.toDataURL("image/png");
  };

  if (image.complete) applyTransparency();
  else image.addEventListener("load", applyTransparency, { once: true });
}

function setupRecommendationMotion() {
  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const reveals = [...document.querySelectorAll(".reveal")];
  const name = document.getElementById("place-name");

  if (name) {
    const words = name.textContent.trim().split(/\s+/);
    name.innerHTML = words
      .map((word, index) => '<span class="word" style="animation-delay:' + (index * 90) + 'ms">' + word + '</span>')
      .join(" ");
  }

  if (reduceMotion) {
    reveals.forEach((element) => element.classList.add("is-visible"));
    if (name) name.classList.add("words-visible");
    return;
  }

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        entry.target.classList.add("is-visible");
        observer.unobserve(entry.target);
      });
    },
    { threshold: 0.16, rootMargin: "0px 0px -8% 0px" }
  );

  reveals.forEach((element) => observer.observe(element));
  if (name) requestAnimationFrame(() => name.classList.add("words-visible"));

  const parallax = document.querySelector("[data-parallax]");
  if (!parallax) return;

  let ticking = false;
  const updateParallax = () => {
    const rect = parallax.getBoundingClientRect();
    const distanceFromCenter = window.innerHeight / 2 - (rect.top + rect.height / 2);
    const offset = Math.max(-18, Math.min(18, distanceFromCenter * 0.04));
    parallax.style.setProperty("--parallax-y", offset.toFixed(1) + "px");
    ticking = false;
  };

  window.addEventListener(
    "scroll",
    () => {
      if (ticking) return;
      ticking = true;
      requestAnimationFrame(updateParallax);
    },
    { passive: true }
  );
  updateParallax();
}

const preferenceTags = document.getElementById("preference-tags");

if (preferenceTags) {
  if (choices.place !== place.id) {
    window.history.replaceState(null, "", "recommendation.html?" + currentQuery);
  }
  renderTags(preferenceTags);
  document.title = place.name + " | NYC by Mood";
  document.getElementById("place-name").textContent = place.name;
  document.getElementById("place-neighborhood").textContent = place.neighborhood + " · Manhattan";
  document.getElementById("place-description").textContent = place.why;
  document.getElementById("place-crowd").textContent = place.crowd;
  document.getElementById("edit-choices-link").href =
    "index.html?" + new URLSearchParams({ ...baseChoices, edit: "1" }).toString();
  document.getElementById("map-link").href = mapsSearchUrl();
  document.getElementById("yelp-link").href = yelpSearchUrl();
  document.getElementById("detail-link").href = "detail.html?" + currentQuery;

  const tryAgainLink = document.getElementById("try-another-link");
  tryAgainLink.href = "recommendation.html?" + nextQuery;
  tryAgainLink.addEventListener("click", (event) => {
    event.preventDefault();
    document.body.classList.add("is-erasing");
    setTimeout(() => {
      window.location.href = tryAgainLink.href;
    }, 300);
  });

  const isCafe = place.type === "cafe";
  const sketchImage = document.getElementById("venue-sketch-image");
  const cafeSketch = document.getElementById("cafe-sketch");
  const parkSketch = document.getElementById("park-sketch");
  const hasCustomSketch = Boolean(place.sketch);
  sketchImage.hidden = !hasCustomSketch;
  sketchImage.style.display = hasCustomSketch ? "block" : "none";
  if (hasCustomSketch) {
    sketchImage.src = place.sketch;
    sketchImage.alt = "Black ink illustration of " + place.name +
      (place.type === "park" ? " and its signature landscape" : " storefront");
    blendSketchIntoPaper(sketchImage);
  }
  const hideCafeSketch = hasCustomSketch || !isCafe;
  const hideParkSketch = hasCustomSketch || isCafe;
  cafeSketch.toggleAttribute("hidden", hideCafeSketch);
  cafeSketch.style.display = hideCafeSketch ? "none" : "block";
  parkSketch.toggleAttribute("hidden", hideParkSketch);
  parkSketch.style.display = hideParkSketch ? "none" : "block";
  const sign = document.getElementById(isCafe ? "cafe-sign" : "park-sign");
  sign.textContent = place.name.length > 24
    ? place.typeLabel.toUpperCase()
    : place.name.toUpperCase();

  setupRecommendationMotion();
}

const detailTitle = document.getElementById("detail-title");

if (detailTitle) {
  document.title = place.name + " | NYC by Mood";
  detailTitle.textContent = place.name;
  document.getElementById("detail-neighborhood").textContent = place.neighborhood + " · Manhattan";
  document.getElementById("detail-description").textContent = place.detail;
  document.getElementById("detail-crowd").textContent = place.crowd;
  document.getElementById("detail-mood").textContent = place.moodLabel;
  document.getElementById("detail-area").textContent = place.areaLabel;
  document.getElementById("detail-type").textContent = place.typeLabel;
  document.getElementById("detail-landmark").textContent =
    place.landmark.charAt(0).toUpperCase() + place.landmark.slice(1);
  const detailSketch = document.getElementById("detail-sketch");
  detailSketch.src = place.sketch;
  detailSketch.alt = "Black ink illustration of " + place.name;
  blendSketchIntoPaper(detailSketch);
  document.getElementById("detail-map-link").href = mapsSearchUrl();
  document.getElementById("detail-yelp-link").href = yelpSearchUrl();
  document.getElementById("back-to-recommendation").href = "recommendation.html?" + currentQuery;
}
