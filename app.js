const words = [
  { level: "beginner", es: "casa", pl: "dom", type: "home" },
  { level: "beginner", es: "agua", pl: "woda", type: "water" },
  { level: "beginner", es: "pan", pl: "chleb", type: "bread" },
  { level: "beginner", es: "libro", pl: "książka", type: "book" },
  { level: "beginner", es: "manzana", pl: "jabłko", type: "apple" },
  { level: "beginner", es: "sol", pl: "słońce", type: "sun" },
  { level: "beginner", es: "mano", pl: "ręka", type: "hand" },
  { level: "beginner", es: "ojo", pl: "oko", type: "eye" },
  { level: "beginner", es: "nariz", pl: "nos", type: "nose" },
  { level: "beginner", es: "boca", pl: "usta", type: "mouth" },
  { level: "intermediate", es: "mercado", pl: "rynek", type: "market" },
  { level: "intermediate", es: "ventana", pl: "okno", type: "window" },
  { level: "intermediate", es: "escuela", pl: "szkoła", type: "school" },
  { level: "intermediate", es: "camino", pl: "droga", type: "road" },
  { level: "intermediate", es: "familia", pl: "rodzina", type: "family" },
  { level: "intermediate", es: "cabeza", pl: "głowa", type: "head" },
  { level: "intermediate", es: "pierna", pl: "noga", type: "leg" },
  { level: "intermediate", es: "corazón", pl: "serce", type: "heart" },
  { level: "advanced", es: "aprendizaje", pl: "nauka", type: "study" },
  { level: "advanced", es: "desayuno", pl: "śniadanie", type: "breakfast" },
  { level: "advanced", es: "pregunta", pl: "pytanie", type: "question" },
  { level: "advanced", es: "respuesta", pl: "odpowiedź", type: "answer" },
  { level: "advanced", es: "tranquilo", pl: "spokojny", type: "calm" },
  { level: "advanced", es: "espalda", pl: "plecy", type: "back" },
  { level: "advanced", es: "rodilla", pl: "kolano", type: "knee" },
  { level: "advanced", es: "hombro", pl: "ramię", type: "shoulder" }
];

const imageDrawings = {
  home: '<svg viewBox="0 0 120 120" role="img" aria-label="house"><path d="M20 58 60 24l40 34v44H30V58z" fill="#dff4eb" stroke="#15835f" stroke-width="5"/><path d="M50 102V72h20v30" fill="#f6d67c" stroke="#15835f" stroke-width="5"/></svg>',
  water: '<svg viewBox="0 0 120 120" role="img" aria-label="water"><path d="M60 16C42 40 32 55 32 72a28 28 0 0 0 56 0C88 55 78 40 60 16z" fill="#d8ecf7" stroke="#1b65a7" stroke-width="5"/></svg>',
  bread: '<svg viewBox="0 0 120 120" role="img" aria-label="bread"><path d="M22 64c0-24 18-38 38-38s38 14 38 38v28H22z" fill="#f6d67c" stroke="#8b6233" stroke-width="5"/><path d="M44 40c-6 10-6 19 0 28M63 37c-5 12-5 22 1 32" fill="none" stroke="#8b6233" stroke-width="4"/></svg>',
  book: '<svg viewBox="0 0 120 120" role="img" aria-label="book"><path d="M24 26h34c9 0 14 5 14 14v58c0-7-5-12-14-12H24z" fill="#f3d9d4" stroke="#a94242" stroke-width="5"/><path d="M72 40c0-9 5-14 14-14h10v60H86c-9 0-14 5-14 12z" fill="#dff4eb" stroke="#15835f" stroke-width="5"/></svg>',
  apple: '<svg viewBox="0 0 120 120" role="img" aria-label="apple"><path d="M60 42c18-16 42-2 38 24-4 28-22 40-38 28-16 12-34 0-38-28-4-26 20-40 38-24z" fill="#f3d9d4" stroke="#a94242" stroke-width="5"/><path d="M62 41c3-12 10-19 23-21" fill="none" stroke="#15835f" stroke-width="5"/></svg>',
  sun: '<svg viewBox="0 0 120 120" role="img" aria-label="sun"><circle cx="60" cy="60" r="24" fill="#f6d67c" stroke="#b58413" stroke-width="5"/><path d="M60 9v18M60 93v18M9 60h18M93 60h18M24 24l13 13M83 83l13 13M96 24 83 37M37 83 24 96" stroke="#b58413" stroke-width="5" stroke-linecap="round"/></svg>',
  market: '<svg viewBox="0 0 120 120" role="img" aria-label="market"><path d="M24 48h72l-7-24H31z" fill="#f3d9d4" stroke="#a94242" stroke-width="5"/><path d="M30 48v48h60V48" fill="#fff" stroke="#18211f" stroke-width="5"/><path d="M46 96V72h28v24" fill="#d8ecf7" stroke="#1b65a7" stroke-width="5"/></svg>',
  window: '<svg viewBox="0 0 120 120" role="img" aria-label="window"><rect x="26" y="24" width="68" height="72" fill="#d8ecf7" stroke="#1b65a7" stroke-width="5"/><path d="M60 24v72M26 60h68" stroke="#1b65a7" stroke-width="5"/></svg>',
  school: '<svg viewBox="0 0 120 120" role="img" aria-label="school"><path d="M18 46 60 22l42 24v50H18z" fill="#fff" stroke="#18211f" stroke-width="5"/><path d="M48 96V70h24v26" fill="#f6d67c" stroke="#8b6233" stroke-width="5"/><path d="M36 46h48" stroke="#a94242" stroke-width="5"/></svg>',
  road: '<svg viewBox="0 0 120 120" role="img" aria-label="road"><path d="M45 16h30l22 88H23z" fill="#64706c" stroke="#18211f" stroke-width="5"/><path d="M60 28v14M60 56v14M60 84v12" stroke="#fff" stroke-width="5" stroke-linecap="round"/></svg>',
  family: '<svg viewBox="0 0 120 120" role="img" aria-label="family"><circle cx="40" cy="40" r="14" fill="#f3d9d4" stroke="#a94242" stroke-width="5"/><circle cx="78" cy="38" r="16" fill="#d8ecf7" stroke="#1b65a7" stroke-width="5"/><path d="M18 98c2-24 16-36 34-36s32 12 34 36" fill="#dff4eb" stroke="#15835f" stroke-width="5"/></svg>',
  study: '<svg viewBox="0 0 120 120" role="img" aria-label="study"><path d="M26 84h68" stroke="#18211f" stroke-width="6"/><path d="M36 30h48v54H36z" fill="#dff4eb" stroke="#15835f" stroke-width="5"/><path d="M48 46h24M48 60h18" stroke="#15835f" stroke-width="5" stroke-linecap="round"/></svg>',
  breakfast: '<svg viewBox="0 0 120 120" role="img" aria-label="breakfast"><circle cx="55" cy="68" r="32" fill="#fff" stroke="#18211f" stroke-width="5"/><circle cx="55" cy="68" r="12" fill="#f6d67c"/><path d="M88 42h12v48H88z" fill="#d8ecf7" stroke="#1b65a7" stroke-width="5"/></svg>',
  question: '<svg viewBox="0 0 120 120" role="img" aria-label="question"><circle cx="60" cy="60" r="44" fill="#d8ecf7" stroke="#1b65a7" stroke-width="5"/><path d="M47 48c1-11 9-18 20-16 10 2 16 10 14 19-2 8-9 11-15 16-4 3-5 6-5 11" fill="none" stroke="#1b65a7" stroke-width="6" stroke-linecap="round"/><circle cx="60" cy="91" r="4" fill="#1b65a7"/></svg>',
  answer: '<svg viewBox="0 0 120 120" role="img" aria-label="answer"><path d="M24 28h72v48H55L36 94V76H24z" fill="#dff4eb" stroke="#15835f" stroke-width="5"/><path d="m43 53 12 12 24-26" fill="none" stroke="#15835f" stroke-width="6" stroke-linecap="round" stroke-linejoin="round"/></svg>',
  calm: '<svg viewBox="0 0 120 120" role="img" aria-label="calm"><path d="M20 70c16-22 36-22 52 0 10 13 20 15 30 5" fill="none" stroke="#1b65a7" stroke-width="6" stroke-linecap="round"/><path d="M28 88c14-12 30-12 44 0 9 8 18 9 26 2" fill="none" stroke="#15835f" stroke-width="6" stroke-linecap="round"/><circle cx="72" cy="34" r="14" fill="#f6d67c"/></svg>',
  hand: '<svg viewBox="0 0 120 120" role="img" aria-label="hand"><path d="M42 56V28c0-5 8-5 8 0v28M50 54V20c0-5 9-5 9 0v34M59 54V24c0-5 9-5 9 0v34M68 58V35c0-5 8-5 8 0v34l7-8c4-4 10 1 7 7L76 94c-5 9-24 11-34 1L25 76c-4-5 2-11 7-7l10 8z" fill="#f3d9d4" stroke="#a94242" stroke-width="5" stroke-linejoin="round"/></svg>',
  eye: '<svg viewBox="0 0 120 120" role="img" aria-label="eye"><path d="M16 60c12-20 27-30 44-30s32 10 44 30c-12 20-27 30-44 30S28 80 16 60z" fill="#fff" stroke="#1b65a7" stroke-width="5"/><circle cx="60" cy="60" r="16" fill="#d8ecf7" stroke="#1b65a7" stroke-width="5"/><circle cx="60" cy="60" r="6" fill="#18211f"/></svg>',
  nose: '<svg viewBox="0 0 120 120" role="img" aria-label="nose"><path d="M62 18c-2 18-5 35-12 51-5 12 2 23 17 22 10-1 17-7 18-16" fill="none" stroke="#a94242" stroke-width="6" stroke-linecap="round"/><path d="M46 88c8 8 25 8 34 0" fill="none" stroke="#a94242" stroke-width="5" stroke-linecap="round"/></svg>',
  mouth: '<svg viewBox="0 0 120 120" role="img" aria-label="mouth"><path d="M24 58c20-13 52-13 72 0-9 20-63 20-72 0z" fill="#f3d9d4" stroke="#a94242" stroke-width="5"/><path d="M31 60h58" stroke="#a94242" stroke-width="5" stroke-linecap="round"/></svg>',
  head: '<svg viewBox="0 0 120 120" role="img" aria-label="head"><circle cx="60" cy="48" r="30" fill="#f3d9d4" stroke="#a94242" stroke-width="5"/><path d="M36 104c5-16 14-24 24-24s19 8 24 24" fill="#dff4eb" stroke="#15835f" stroke-width="5"/></svg>',
  leg: '<svg viewBox="0 0 120 120" role="img" aria-label="leg"><path d="M48 18h24v45L84 99c2 6-3 10-9 8l-16-5-13 5c-6 2-12-3-9-9l11-35z" fill="#d8ecf7" stroke="#1b65a7" stroke-width="5" stroke-linejoin="round"/></svg>',
  heart: '<svg viewBox="0 0 120 120" role="img" aria-label="heart"><path d="M60 98 27 64c-18-20 8-48 33-26 25-22 51 6 33 26z" fill="#f3d9d4" stroke="#a94242" stroke-width="5" stroke-linejoin="round"/></svg>',
  back: '<svg viewBox="0 0 120 120" role="img" aria-label="back"><path d="M38 22c15 10 29 10 44 0 7 20 8 46 0 76H38c-8-30-7-56 0-76z" fill="#dff4eb" stroke="#15835f" stroke-width="5"/><path d="M60 31v58" stroke="#15835f" stroke-width="5" stroke-linecap="round"/></svg>',
  knee: '<svg viewBox="0 0 120 120" role="img" aria-label="knee"><path d="M46 18h28v34c0 12-8 19-18 22-8 3-12 10-9 21" fill="none" stroke="#1b65a7" stroke-width="12" stroke-linecap="round"/><circle cx="56" cy="72" r="14" fill="#f6d67c" stroke="#8b6233" stroke-width="5"/></svg>',
  shoulder: '<svg viewBox="0 0 120 120" role="img" aria-label="shoulder"><path d="M25 93c4-25 17-38 35-38s31 13 35 38" fill="#d8ecf7" stroke="#1b65a7" stroke-width="5"/><circle cx="60" cy="33" r="18" fill="#f3d9d4" stroke="#a94242" stroke-width="5"/></svg>'
};

const promptCues = {
  home: "🏠",
  water: "💧",
  bread: "🍞",
  book: "📘",
  apple: "🍎",
  sun: "☀️",
  hand: "✋",
  eye: "👁️",
  nose: "👃",
  mouth: "👄",
  market: "🛒",
  window: "🪟",
  school: "🏫",
  road: "🛣️",
  family: "👨‍👩‍👧",
  head: "🙂",
  leg: "🦵",
  heart: "❤️",
  study: "✏️",
  breakfast: "🥣",
  question: "❓",
  answer: "✅",
  calm: "🌈",
  back: "🎒",
  knee: "🦵",
  shoulder: "💪",
  math: "🧮"
};

const labels = {
  modes: {
    words: "Palabras / Słowa",
    images: "Imágenes / Obrazki",
    writing: "Escribir / Pisanie",
    math: "Números / Liczby"
  },
  ready: "Listo. Gotowe.",
  translate: "Traduce la palabra / Przetłumacz słowo",
  picture: "Une imagen y palabra / Połącz obrazek i słowo",
  write: "Escribe la traducción / Wpisz tłumaczenie",
  check: "Comprobar / Sprawdź",
  correct: "Correcto / Dobrze",
  almost: "Casi / Prawie",
  answer: "Respuesta / Odpowiedź",
  listen: "Escuchar / Słuchaj",
  noSpeech: "Audio no disponible en este navegador / Audio niedostępne w tej przeglądarce",
  mathEsPl: "Escucha en polaco y calcula",
  mathPlEs: "Escucha en español y calcula",
  coachWords: "Mira la pista. Spójrz na podpowiedź!",
  coachImages: "Busca el dibujo. Znajdź obrazek!",
  coachWriting: "Escribe con calma. Pisz spokojnie!",
  coachMath: "Escucha y cuenta. Słuchaj i licz!"
};

const state = {
  direction: "es-pl",
  level: "beginner",
  mode: "words",
  score: 0,
  streak: 0,
  round: 1,
  current: null,
  correct: "",
  speechText: "",
  speechLang: "",
  answerSpeechText: "",
  answerSpeechLang: "",
  voiceNameByLang: {
    "es-ES": "",
    "pl-PL": ""
  },
  answered: false
};

const els = {
  score: document.querySelector("#score"),
  streak: document.querySelector("#streak"),
  round: document.querySelector("#round"),
  modeLabel: document.querySelector("#modeLabel"),
  nextButton: document.querySelector("#nextButton"),
  visualStage: document.querySelector("#visualStage"),
  promptLabel: document.querySelector("#promptLabel"),
  promptCue: document.querySelector("#promptCue"),
  prompt: document.querySelector("#prompt"),
  answerZone: document.querySelector("#answerZone"),
  feedback: document.querySelector("#feedback"),
  voiceSelect: document.querySelector("#voiceSelect"),
  controlPanel: document.querySelector("#controlPanel"),
  panelOverlay: document.querySelector("#panelOverlay"),
  panelClose: document.querySelector("#panelClose"),
  settingsToggle: document.querySelector("#settingsToggle"),
  mobileStatus: document.querySelector("#mobileStatus")
};

const levelOrder = ["beginner", "intermediate", "advanced"];

if ("speechSynthesis" in window) {
  window.speechSynthesis.getVoices();
  window.speechSynthesis.onvoiceschanged = updateVoiceSelect;
}

function availableWords() {
  const maxLevel = levelOrder.indexOf(state.level);
  return words.filter((word) => levelOrder.indexOf(word.level) <= maxLevel);
}

function pickOne(items) {
  return items[Math.floor(Math.random() * items.length)];
}

function shuffle(items) {
  return [...items].sort(() => Math.random() - 0.5);
}

function sourceKey() {
  return state.direction === "es-pl" ? "es" : "pl";
}

function targetKey() {
  return state.direction === "es-pl" ? "pl" : "es";
}

function targetSpeechLang() {
  return state.direction === "es-pl" ? "pl-PL" : "es-ES";
}

function voicesForLang(lang) {
  if (!("speechSynthesis" in window)) return [];
  return window.speechSynthesis
    .getVoices()
    .filter((voice) => voice.lang.toLowerCase().startsWith(lang.slice(0, 2).toLowerCase()));
}

function escapeHtml(value) {
  return value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

function updateVoiceSelect() {
  const lang = targetSpeechLang();
  const voices = voicesForLang(lang);
  els.voiceSelect.innerHTML = `
    <option value="">Automática / Automatyczny</option>
    ${voices
      .map((voice) => `<option value="${escapeHtml(voice.name)}">${escapeHtml(voice.name)} (${escapeHtml(voice.lang)})</option>`)
      .join("")}
  `;
  els.voiceSelect.value = state.voiceNameByLang[lang] || "";
  els.voiceSelect.disabled = voices.length === 0;
}

function renderStats() {
  els.score.textContent = state.score;
  els.streak.textContent = state.streak;
  els.round.textContent = state.round;
}

function renderMobileStatus() {
  const direction = state.direction === "es-pl" ? "ES -> PL" : "PL -> ES";
  const levelNames = {
    beginner: "Básico",
    intermediate: "Medio",
    advanced: "Avanzado"
  };
  els.mobileStatus.textContent = `${direction} · ${levelNames[state.level]}`;
}

function setFeedback(message, kind = "") {
  els.feedback.textContent = message;
  els.feedback.className = `feedback ${kind}`;
}

function openPanel() {
  els.controlPanel.classList.add("is-open");
  els.panelOverlay.hidden = false;
  document.body.classList.add("panel-open");
}

function closePanel() {
  els.controlPanel.classList.remove("is-open");
  els.panelOverlay.hidden = true;
  document.body.classList.remove("panel-open");
}

function setPromptCue(value) {
  els.promptCue.textContent = value;
}

function setCoachText() {
  const textByMode = {
    words: labels.coachWords,
    images: labels.coachImages,
    writing: labels.coachWriting,
    math: labels.coachMath
  };
  document.querySelector("#coachText").textContent = textByMode[state.mode];
}

function choicesFor(correctWord) {
  const key = targetKey();
  const distractors = shuffle(availableWords().filter((word) => word !== correctWord))
    .slice(0, 3)
    .map((word) => word[key]);
  return shuffle([correctWord[key], ...distractors]);
}

function renderChoiceMode(item, prompt, label) {
  state.correct = item[targetKey()];
  state.answerSpeechText = state.correct;
  state.answerSpeechLang = targetSpeechLang();
  setPromptCue(promptCues[item.type] || "⭐");
  els.promptLabel.textContent = label;
  els.prompt.textContent = prompt;
  els.answerZone.innerHTML = `<div class="choice-grid">${choicesFor(item)
    .map((choice) => `<button class="choice" type="button">${choice}</button>`)
    .join("")}</div>`;
  document.querySelectorAll(".choice").forEach((button) => {
    button.addEventListener("click", () => checkAnswer(button.textContent));
  });
}

function renderWritingMode(item) {
  state.correct = item[targetKey()];
  state.answerSpeechText = state.correct;
  state.answerSpeechLang = targetSpeechLang();
  setPromptCue(promptCues[item.type] || "⭐");
  els.promptLabel.textContent = labels.write;
  els.prompt.textContent = item[sourceKey()];
  els.answerZone.innerHTML = `
    <form class="text-answer" id="answerForm">
      <input id="typedAnswer" type="text" autocomplete="off" spellcheck="false" aria-label="Tu respuesta">
      <button class="submit-button" type="submit">${labels.check}</button>
    </form>
  `;
  document.querySelector("#answerForm").addEventListener("submit", (event) => {
    event.preventDefault();
    checkAnswer(document.querySelector("#typedAnswer").value);
  });
  document.querySelector("#typedAnswer").focus();
}

const spanishNumbers = {
  0: "cero",
  1: "uno",
  2: "dos",
  3: "tres",
  4: "cuatro",
  5: "cinco",
  6: "seis",
  7: "siete",
  8: "ocho",
  9: "nueve",
  10: "diez",
  11: "once",
  12: "doce",
  13: "trece",
  14: "catorce",
  15: "quince",
  16: "dieciséis",
  17: "diecisiete",
  18: "dieciocho",
  19: "diecinueve",
  20: "veinte",
  30: "treinta",
  40: "cuarenta",
  50: "cincuenta",
  60: "sesenta"
};

const polishNumbers = {
  0: "zero",
  1: "jeden",
  2: "dwa",
  3: "trzy",
  4: "cztery",
  5: "pięć",
  6: "sześć",
  7: "siedem",
  8: "osiem",
  9: "dziewięć",
  10: "dziesięć",
  11: "jedenaście",
  12: "dwanaście",
  13: "trzynaście",
  14: "czternaście",
  15: "piętnaście",
  16: "szesnaście",
  17: "siedemnaście",
  18: "osiemnaście",
  19: "dziewiętnaście",
  20: "dwadzieścia",
  30: "trzydzieści",
  40: "czterdzieści",
  50: "pięćdziesiąt",
  60: "sześćdziesiąt"
};

function numberToSpanish(number) {
  if (spanishNumbers[number]) return spanishNumbers[number];
  if (number < 30) return `veinti${spanishNumbers[number - 20]}`;
  const tens = Math.floor(number / 10) * 10;
  const ones = number % 10;
  return ones ? `${spanishNumbers[tens]} y ${spanishNumbers[ones]}` : spanishNumbers[tens];
}

function numberToPolish(number) {
  if (polishNumbers[number]) return polishNumbers[number];
  const tens = Math.floor(number / 10) * 10;
  const ones = number % 10;
  return ones ? `${polishNumbers[tens]} ${polishNumbers[ones]}` : polishNumbers[tens];
}

function operationWords(op, lang) {
  if (op === "+") return lang === "pl" ? "plus" : "más";
  if (op === "-") return lang === "pl" ? "minus" : "menos";
  return lang === "pl" ? "razy" : "por";
}

function mathSpeechText(left, op, right) {
  const lang = state.direction === "es-pl" ? "pl" : "es";
  const sayNumber = lang === "pl" ? numberToPolish : numberToSpanish;
  state.speechLang = lang === "pl" ? "pl-PL" : "es-ES";
  state.speechText = `${sayNumber(left)} ${operationWords(op, lang)} ${sayNumber(right)}`;
  return state.speechText;
}

function preferredVoice(lang) {
  if (!("speechSynthesis" in window)) return null;
  const voices = window.speechSynthesis.getVoices();
  const selectedName = state.voiceNameByLang[lang];
  if (selectedName) {
    const selected = voices.find((voice) => voice.name === selectedName);
    if (selected) return selected;
  }
  const exact = voices.filter((voice) => voice.lang.toLowerCase() === lang.toLowerCase());
  const family = voices.filter((voice) => voice.lang.toLowerCase().startsWith(lang.slice(0, 2).toLowerCase()));
  const candidates = exact.length ? exact : family;
  if (!candidates.length) return null;

  const preferredNames = lang.startsWith("es")
    ? ["Mónica", "Monica", "Paulina", "Marisol", "Jorge", "Diego", "Google español", "Google español de España"]
    : ["Zosia", "Agnieszka", "Google polski", "Paulina"];

  return (
    candidates.find((voice) => preferredNames.some((name) => voice.name.includes(name))) ||
    candidates.find((voice) => voice.localService) ||
    candidates[0]
  );
}

function speakText(text, lang, showError = true) {
  if (!("speechSynthesis" in window) || !("SpeechSynthesisUtterance" in window)) {
    if (showError) setFeedback(labels.noSpeech, "is-wrong");
    return;
  }
  window.speechSynthesis.cancel();
  const utterance = new SpeechSynthesisUtterance(text);
  utterance.lang = lang;
  const voice = preferredVoice(lang);
  if (voice) utterance.voice = voice;
  utterance.rate = 0.82;
  window.speechSynthesis.speak(utterance);
}

function speakCurrentMath() {
  speakText(state.speechText, state.speechLang);
}

function speakCorrectAnswer() {
  if (state.answerSpeechText && state.answerSpeechLang) {
    speakText(state.answerSpeechText, state.answerSpeechLang, false);
  }
}

function mathRange() {
  if (state.level === "advanced") return { min: 4, max: 60, ops: ["+", "-", "x"] };
  if (state.level === "intermediate") return { min: 2, max: 30, ops: ["+", "-"] };
  return { min: 1, max: 12, ops: ["+"] };
}

function mathChoices(answer) {
  const offsets = shuffle([-6, -4, -2, 1, 3, 5, 8]);
  const options = new Set([answer]);
  offsets.forEach((offset) => {
    if (options.size < 4 && answer + offset >= 0) options.add(answer + offset);
  });
  while (options.size < 4) {
    options.add(answer + options.size + 1);
  }
  return shuffle([...options]);
}

function renderMathMode() {
  const range = mathRange();
  const first = Math.floor(Math.random() * (range.max - range.min + 1)) + range.min;
  const second = Math.floor(Math.random() * (range.max - range.min + 1)) + range.min;
  const op = pickOne(range.ops);
  const answer = op === "+" ? first + second : op === "-" ? Math.abs(first - second) : first * second;
  const left = op === "-" ? Math.max(first, second) : first;
  const right = op === "-" ? Math.min(first, second) : second;
  const options = mathChoices(answer);
  state.correct = String(answer);
  mathSpeechText(left, op, right);
  const sayAnswer = state.speechLang === "pl-PL" ? numberToPolish : numberToSpanish;
  state.answerSpeechText = sayAnswer(answer);
  state.answerSpeechLang = state.speechLang;
  setPromptCue(promptCues.math);
  els.visualStage.classList.remove("is-visible");
  els.visualStage.innerHTML = "";
  els.promptLabel.textContent = state.direction === "es-pl" ? labels.mathEsPl : labels.mathPlEs;
  els.prompt.textContent = `${left} ${op} ${right}`;
  els.answerZone.innerHTML = `
    <div class="math-listen">
      <button class="listen-button" id="listenButton" type="button">${labels.listen}</button>
      <span>${state.speechLang === "pl-PL" ? "Polski" : "Español"}</span>
    </div>
    <div class="choice-grid">${options
      .map((choice) => `<button class="choice" type="button">${choice}</button>`)
      .join("")}</div>
  `;
  document.querySelector("#listenButton").addEventListener("click", speakCurrentMath);
  document.querySelectorAll(".choice").forEach((button) => {
    button.addEventListener("click", () => checkAnswer(button.textContent));
  });
}

function renderChallenge() {
  const item = pickOne(availableWords());
  state.current = item;
  state.answered = false;
  els.modeLabel.textContent = labels.modes[state.mode];
  setCoachText();
  setFeedback(labels.ready);
  els.visualStage.classList.remove("is-visible");
  els.visualStage.innerHTML = "";

  if (state.mode === "images") {
    els.visualStage.innerHTML = imageDrawings[item.type] || "";
    els.visualStage.classList.add("is-visible");
    renderChoiceMode(item, item[sourceKey()], labels.picture);
    return;
  }

  if (state.mode === "writing") {
    renderWritingMode(item);
    return;
  }

  if (state.mode === "math") {
    renderMathMode();
    return;
  }

  renderChoiceMode(item, item[sourceKey()], labels.translate);
}

function normalize(value) {
  return value
    .trim()
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "");
}

function checkAnswer(answer) {
  if (state.answered || !answer.trim()) return;
  state.answered = true;
  const isRight = normalize(answer) === normalize(state.correct);
  if (isRight) {
    state.score += 10 + state.streak;
    state.streak += 1;
    setFeedback(`★ ${labels.correct}: ${state.correct}`, "is-right");
    speakCorrectAnswer();
  } else {
    state.streak = 0;
    setFeedback(`${labels.almost}. ${labels.answer}: ${state.correct}`, "is-wrong");
  }
  state.round += 1;
  renderStats();
  document.querySelectorAll(".choice, .submit-button, #typedAnswer").forEach((control) => {
    control.disabled = true;
  });
}

function setActive(selector, valueName, value) {
  document.querySelectorAll(selector).forEach((button) => {
    button.classList.toggle("is-active", button.dataset[valueName] === value);
  });
}

document.querySelectorAll("[data-direction]").forEach((button) => {
  button.addEventListener("click", () => {
    state.direction = button.dataset.direction;
    setActive("[data-direction]", "direction", state.direction);
    updateVoiceSelect();
    renderMobileStatus();
    closePanel();
    renderChallenge();
  });
});

els.voiceSelect.addEventListener("change", () => {
  state.voiceNameByLang[targetSpeechLang()] = els.voiceSelect.value;
});

document.querySelectorAll("[data-level]").forEach((button) => {
  button.addEventListener("click", () => {
    state.level = button.dataset.level;
    setActive("[data-level]", "level", state.level);
    renderMobileStatus();
    closePanel();
    renderChallenge();
  });
});

document.querySelectorAll("[data-mode]").forEach((button) => {
  button.addEventListener("click", () => {
    state.mode = button.dataset.mode;
    setActive("[data-mode]", "mode", state.mode);
    renderChallenge();
  });
});

els.nextButton.addEventListener("click", renderChallenge);
els.settingsToggle.addEventListener("click", openPanel);
els.panelClose.addEventListener("click", closePanel);
els.panelOverlay.addEventListener("click", closePanel);

renderStats();
renderMobileStatus();
updateVoiceSelect();
renderChallenge();
