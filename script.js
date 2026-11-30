const moods = [
  { value: "quiet", label: "Quiet" },
  { value: "creative", label: "Creative" },
  { value: "social", label: "Social" },
  { value: "romantic", label: "Romantic" },
  { value: "productive", label: "Productive" },
  { value: "adventurous", label: "Adventurous" }
];

const placeTypes = [
  { value: "cafe", label: "Cafe" },
  { value: "bookstore", label: "Bookstore" },
  { value: "museum", label: "Museum" },
  { value: "park", label: "Park" },
  { value: "library", label: "Library" },
  { value: "restaurant", label: "Restaurant" }
];

const areas = [
  { value: "downtown", label: "Downtown" },
  { value: "midtown", label: "Midtown" },
  { value: "uptown", label: "Uptown" },
  { value: "anywhere", label: "Anywhere" }
];

const params = new URLSearchParams(window.location.search);
const validValue = (items, value, fallback) =>
  items.some((item) => item.value === value) ? value : fallback;

// This state object is the source of truth for every visible choice.
const state = {
  mood: validValue(moods, params.get("mood"), "quiet"),
  type: validValue(placeTypes, params.get("type"), "cafe"),
  area: validValue(areas, params.get("area"), "midtown")
};

const moodContainer = document.getElementById("mood-options");
const placeContainer = document.getElementById("place-options");
const selectionLine = document.getElementById("selection-line");
const moodFeedback = document.getElementById("mood-feedback");
const areaSelect = document.getElementById("area-select");
const recommendationLink = document.getElementById("recommendation-link");

function labelFor(items, value) {
  return items.find((item) => item.value === value).label;
}

function renderButtons(container, items, stateKey) {
  container.replaceChildren();

  items.forEach((item) => {
    const button = document.createElement("button");
    const isSelected = item.value === state[stateKey];

    button.type = "button";
    button.className = "choice";
    button.classList.toggle("is-selected", isSelected);
    button.setAttribute("aria-pressed", String(isSelected));
    button.textContent = item.label;

    button.addEventListener("click", () => {
      state[stateKey] = item.value;
      render();
    });

    container.appendChild(button);
  });
}

areaSelect.addEventListener("change", (event) => {
  state.area = event.target.value;
  render();
});

function render() {
  renderButtons(moodContainer, moods, "mood");
  renderButtons(placeContainer, placeTypes, "type");

  areaSelect.value = state.area;

  const moodLabel = labelFor(moods, state.mood);
  const typeLabel = labelFor(placeTypes, state.type);
  const areaLabel = labelFor(areas, state.area);
  selectionLine.textContent = `${moodLabel} / ${typeLabel} / ${areaLabel}`;

  moodFeedback.textContent = state.mood === "quiet"
    ? "We'll prioritize calm, low-noise spots."
    : `We'll prioritize places that feel ${moodLabel.toLowerCase()}.`;

  const query = new URLSearchParams(state).toString();
  recommendationLink.href = `recommendation.html?${query}`;
}

render();
