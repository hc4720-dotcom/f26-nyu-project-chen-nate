const resultParams = new URLSearchParams(window.location.search);
const choices = {
  mood: NYC_BY_MOOD_LABELS.moods[resultParams.get("mood")] ? resultParams.get("mood") : "quiet",
  type: NYC_BY_MOOD_LABELS.types[resultParams.get("type")] ? resultParams.get("type") : "cafe",
  area: NYC_BY_MOOD_LABELS.areas[resultParams.get("area")] ? resultParams.get("area") : "midtown"
};
const place = getNYCRecommendation(choices);
const query = new URLSearchParams(choices).toString();

function renderTags(container) {
  container.replaceChildren();
  [place.moodLabel, place.typeLabel, place.areaLabel].forEach((label) => {
    const item = document.createElement("li");
    item.textContent = label;
    container.appendChild(item);
  });
}

const preferenceTags = document.getElementById("preference-tags");

if (preferenceTags) {
  renderTags(preferenceTags);
  document.getElementById("place-meta").textContent = `${place.typeLabel} / ${place.areaLabel}`;
  document.getElementById("place-name").textContent = place.name;
  document.getElementById("place-neighborhood").textContent = place.neighborhood;
  document.getElementById("place-description").textContent = place.description;
  document.getElementById("place-icon").textContent = place.icon;
  document.getElementById("place-visual-label").textContent = `${place.moodLabel} in ${place.areaLabel}`;
  document.getElementById("edit-choices-link").href = `index.html?${query}#mood`;
  document.getElementById("change-choices-link").href = `index.html?${query}#mood`;
  document.getElementById("view-place-link").href = `detail.html?${query}`;
  document.getElementById("map-link").href = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(`${place.name} ${place.neighborhood}`)}`;
}

const detailTags = document.getElementById("detail-preference-tags");

if (detailTags) {
  renderTags(detailTags);
  document.getElementById("detail-meta").textContent = `${place.typeLabel} / ${place.areaLabel}`;
  document.getElementById("detail-title").textContent = place.name;
  document.getElementById("detail-neighborhood").textContent = place.neighborhood;
  document.getElementById("detail-description").textContent = place.description;
  document.getElementById("detail-place-icon").textContent = place.icon;
  document.getElementById("detail-visual-label").textContent = `${place.moodLabel} in ${place.areaLabel}`;
  document.getElementById("detail-area").textContent = place.areaLabel;
  document.getElementById("detail-best-for").textContent = `${place.moodLabel.toLowerCase()} moments`;
  document.getElementById("detail-type").textContent = place.typeLabel;
  document.getElementById("back-to-recommendation").href = `recommendation.html?${query}`;
  document.getElementById("detail-back-link").href = `recommendation.html?${query}`;
  document.getElementById("detail-map-link").href = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(`${place.name} ${place.neighborhood}`)}`;
}
