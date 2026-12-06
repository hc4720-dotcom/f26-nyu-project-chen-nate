const moods = [
  { value: "quiet", label: "Quiet", note: "space to exhale" },
  { value: "creative", label: "Creative", note: "something to notice" },
  { value: "social", label: "Social", note: "a little energy" },
  { value: "romantic", label: "Romantic", note: "soft edges" },
  { value: "productive", label: "Productive", note: "tables, seating, and focus" },
  { value: "adventurous", label: "Adventurous", note: "somewhere unexpected" }
];

const placeTypes = [
  { value: "cafe", label: "Café", note: "A table, a cup, a pause." },
  { value: "park", label: "Park", note: "A path, some air, a wider view." }
];

const areas = [
  { value: "downtown", label: "Downtown", note: "Below 14th Street" },
  { value: "midtown", label: "Midtown", note: "14th to 59th Street" },
  { value: "uptown", label: "Uptown", note: "Above 59th Street" },
  { value: "anywhere", label: "Anywhere", note: "Let the mood decide" }
];

const moodSketches = {
  quiet: '<svg viewBox="0 0 120 82" aria-hidden="true"><path d="M20 62h80M29 60V31h62v29M42 31v-8h36v8M48 47h24M52 55h16" /><path d="M31 67c13-5 45-5 58 0" /></svg>',
  creative: '<svg viewBox="0 0 120 82" aria-hidden="true"><path d="M25 61l18-40 45 19-18 30zM42 32l44 19M49 47l17 7M76 24c8 1 14 7 15 14" /><path d="M28 66c13 4 48 5 65-1" /></svg>',
  social: '<svg viewBox="0 0 120 82" aria-hidden="true"><circle cx="39" cy="29" r="9"/><circle cx="79" cy="29" r="9"/><path d="M23 62c2-16 10-23 20-23s18 7 20 23M58 61c2-15 10-22 20-22s18 7 20 23M47 65h28" /></svg>',
  romantic: '<svg viewBox="0 0 120 82" aria-hidden="true"><path d="M22 61h76M33 58l5-23h18l5 23M65 58l4-23h18l5 23M43 34c-3-8 1-13 7-13s10 5 7 13M73 34c-3-8 1-13 7-13s10 5 7 13" /></svg>',
  productive: '<svg viewBox="0 0 120 82" aria-hidden="true"><path d="M20 63h80M29 59h62l-8-32H37zM43 52h34M48 65h24" /><path d="M84 22c5 2 8 6 8 11" /></svg>',
  adventurous: '<svg viewBox="0 0 120 82" aria-hidden="true"><path d="M22 64l17-43 18 38 14-26 25 31zM41 20l7 8 7-5 7 8M71 33l8 10 7-5" /><path d="M18 68c20-4 65-4 84 0" /></svg>'
};

const placeSketches = {
  cafe: '<svg viewBox="0 0 320 190" aria-hidden="true"><path d="M30 161h260M50 158V42h220v116M50 70h220M82 70v88M238 70v88M104 158v-62h70v62M185 96h35v31h-35zM65 54h190" /><path d="M113 55c18-13 76-13 94 0M119 121h38M123 125l-4 28M153 125l5 28M194 143h26M199 143v15M215 143v15" /><path d="M124 109h27M130 104c-4-7 0-11 5-13M142 104c-4-7 0-11 5-13" /></svg>',
  park: '<svg viewBox="0 0 320 190" aria-hidden="true"><path d="M24 162h272M48 158c8-36 31-56 65-61M272 158c-8-36-31-56-65-61M113 162c10-32 20-51 47-67 27 16 37 35 47 67" /><path d="M63 120V64M48 94c0-22 11-39 27-39s27 17 27 39M237 120V58M220 89c0-22 12-39 29-39s29 17 29 39M123 105V52M108 77c0-20 11-35 26-35s25 15 25 35" /><path d="M78 139h53M84 139v20M125 139v20M211 136h44M217 136v22M249 136v22" /></svg>'
};

const params = new URLSearchParams(window.location.search);
const validValue = (items, value) =>
  items.some((item) => item.value === value) ? value : null;

const state = {
  mood: validValue(moods, params.get("mood")),
  type: validValue(placeTypes, params.get("type")),
  area: validValue(areas, params.get("area"))
};

const intro = document.getElementById("intro");
const wizard = document.getElementById("wizard");
const startButton = document.getElementById("start-button");
const screens = [...document.querySelectorAll(".step-screen")];
const progressLabel = document.getElementById("progress-label");
const progressFill = document.getElementById("progress-fill");
const status = document.getElementById("selection-status");
const recommendationLink = document.getElementById("recommendation-link");
let currentStep = 0;

function choiceButton(item, stateKey, sketch, className) {
  const button = document.createElement("button");
  const selected = state[stateKey] === item.value;
  button.type = "button";
  button.className = className;
  button.classList.toggle("is-selected", selected);
  button.setAttribute("aria-pressed", String(selected));
  button.dataset.value = item.value;
  button.innerHTML =
    '<span class="choice-sketch">' + sketch + '</span>' +
    '<span class="choice-copy"><strong>' + item.label + '</strong><small>' + item.note + '</small></span>' +
    '<span class="pencil-circle" aria-hidden="true"></span>';
  button.addEventListener("click", () => {
    state[stateKey] = item.value;
    render();
    status.textContent = item.label + " selected.";
  });
  return button;
}

function renderChoices() {
  const moodContainer = document.getElementById("mood-options");
  moodContainer.replaceChildren(
    ...moods.map((item) => choiceButton(item, "mood", moodSketches[item.value], "sketch-choice mood-choice"))
  );

  const placeContainer = document.getElementById("place-options");
  placeContainer.replaceChildren(
    ...placeTypes.map((item) => choiceButton(item, "type", placeSketches[item.value], "sketch-choice place-choice"))
  );

  const areaContainer = document.getElementById("area-options");
  areaContainer.replaceChildren(
    ...areas.map((item, index) => {
      const areaSketch =
        '<svg viewBox="0 0 160 54" aria-hidden="true"><path d="M9 40 C35 ' +
        (31 - index * 4) + ', 57 ' + (38 - index * 3) + ', 81 ' + (25 + index * 2) +
        ' S125 ' + (16 + index * 4) + ', 151 ' + (24 + index * 3) + '" /><circle cx="' +
        (34 + index * 28) + '" cy="' + (31 - index * 2) + '" r="4" /></svg>';
      return choiceButton(item, "area", areaSketch, "sketch-choice area-choice");
    })
  );
}

function currentSelectionComplete() {
  return Boolean(state.mood && state.type && state.area);
}

function updateActions() {
  screens.forEach((screen, index) => {
    const next = screen.querySelector(".next-button");
    if (!next) return;
    const key = index === 0 ? "mood" : "type";
    next.disabled = !state[key];
    next.textContent = state[key] ? "Continue →" : index === 0 ? "Choose a mood" : "Choose a place";
  });

  if (currentSelectionComplete()) {
    const query = new URLSearchParams(state).toString();
    recommendationLink.href = "recommendation.html?" + query;
    recommendationLink.classList.remove("is-disabled");
    recommendationLink.removeAttribute("aria-disabled");
  } else {
    recommendationLink.removeAttribute("href");
    recommendationLink.classList.add("is-disabled");
    recommendationLink.setAttribute("aria-disabled", "true");
  }
}

function render() {
  renderChoices();
  updateActions();
}

function showStep(nextStep) {
  currentStep = Math.max(0, Math.min(nextStep, screens.length - 1));
  screens.forEach((screen, index) => {
    screen.hidden = index !== currentStep;
    screen.classList.toggle("is-entering", index === currentStep);
  });
  progressLabel.textContent = String(currentStep + 1).padStart(2, "0") + " / 03";
  progressFill.style.width = ((currentStep + 1) / 3) * 100 + "%";
  window.scrollTo({ top: 0, behavior: "smooth" });
  setTimeout(() => screens[currentStep].classList.remove("is-entering"), 500);
}

function openWizard(step = 0) {
  intro.hidden = true;
  wizard.hidden = false;
  document.body.classList.add("wizard-open");
  showStep(step);
}

startButton.addEventListener("click", () => openWizard(0));

document.querySelectorAll(".next-button").forEach((button, index) => {
  button.addEventListener("click", () => showStep(index + 1));
});

document.querySelectorAll(".back-button").forEach((button, index) => {
  button.addEventListener("click", () => {
    if (index === 0) {
      wizard.hidden = true;
      intro.hidden = false;
      document.body.classList.remove("wizard-open");
      window.scrollTo({ top: 0, behavior: "smooth" });
      return;
    }
    showStep(index - 1);
  });
});

recommendationLink.addEventListener("click", (event) => {
  if (!currentSelectionComplete()) event.preventDefault();
});

render();

if (params.get("edit") === "1") {
  openWizard(0);
}
