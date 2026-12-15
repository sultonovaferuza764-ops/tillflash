const BASE_WORDS = [
  {
    uz: "Salom",
    ru: "Привет",
    en: "Hello",
    example: "Salom! Bugun qandaysiz? · Привет! Как дела? · Hello! How are you?"
  },
  {
    uz: "Rahmat",
    ru: "Спасибо",
    en: "Thank you",
    example: "Yordamingiz uchun katta rahmat! · Большое спасибо за помощь! · Thank you so much for your help!"
  },
  {
    uz: "Iltimos",
    ru: "Пожалуйста",
    en: "Please",
    example: "Iltimos, menga yordam bering. · Пожалуйста, помогите мне. · Please help me."
  },
  {
    uz: "Kechirasiz",
    ru: "Извините",
    en: "Sorry",
    example: "Kechirasiz, kechikdim. · Извините, я опоздал. · Sorry, I am late."
  },
  {
    uz: "Do‘st",
    ru: "Друг",
    en: "Friend",
    example: "U mening yaxshi do‘stim. · Он мой хороший друг. · He is my good friend."
  },
  {
    uz: "Kitob",
    ru: "Книга",
    en: "Book",
    example: "Men qiziqarli kitob o‘qiyapman. · Я читаю интересную книгу. · I am reading an interesting book."
  },
  {
    uz: "Suv",
    ru: "Вода",
    en: "Water",
    example: "Menga bir stakan suv bering. · Дайте мне стакан воды. · Give me a glass of water."
  },
  {
    uz: "Bugun",
    ru: "Сегодня",
    en: "Today",
    example: "Bugun ob-havo juda yaxshi. · Сегодня хорошая погода. · The weather is nice today."
  },
  {
    uz: "Ertaga",
    ru: "Завтра",
    en: "Tomorrow",
    example: "Ertaga uchrashamiz. · Увидимся завтра. · See you tomorrow."
  },
  {
    uz: "Yaxshi",
    ru: "Хорошо",
    en: "Good",
    example: "Hammasi juda yaxshi. · Всё очень хорошо. · Everything is very good."
  },
  {
    uz: "Qahva",
    ru: "Кофе",
    en: "Coffee",
    example: "Ertalab issiq qahva ichaman. · Утром я пью горячий кофе. · I drink hot coffee in the morning."
  },
  {
    uz: "Yo‘l",
    ru: "Дорога",
    en: "Road",
    example: "Bu uyga olib boradigan yo‘l. · Это дорога к дому. · This is the road to the house."
  }
];

const EXTRA_100_LESSONS = [
  ["Ha", "Да", "Yes"],
  ["Yo‘q", "Нет", "No"],
  ["Xayr", "Пока", "Goodbye"],
  ["Yomon", "Плохо", "Bad"],
  ["Ajoyib", "Отлично", "Awesome"],
  ["Bir", "Один", "One"],
  ["Ikki", "Два", "Two"],
  ["Uch", "Три", "Three"],
  ["To‘rt", "Четыре", "Four"],
  ["Besh", "Пять", "Five"],
  ["Olti", "Шесть", "Six"],
  ["Yetti", "Семь", "Seven"],
  ["Sakkiz", "Восемь", "Eight"],
  ["To‘qqiz", "Девять", "Nine"],
  ["O‘n", "Десять", "Ten"],
  ["Qizil", "Красный", "Red"],
  ["Ko‘k", "Синий", "Blue"],
  ["Yashil", "Зелёный", "Green"],
  ["Sariq", "Жёлтый", "Yellow"],
  ["Oq", "Белый", "White"],
  ["Qora", "Чёрный", "Black"],
  ["Olovrang", "Оранжевый", "Orange"],
  ["Binafsha", "Фиолетовый", "Purple"],
  ["Pushti", "Розовый", "Pink"],
  ["Kulrang", "Серый", "Grey"],
  ["Ona", "Мама", "Mother"],
  ["Ota", "Папа", "Father"],
  ["Aka", "Старший брат", "Older brother"],
  ["Opa", "Старшая сестра", "Older sister"],
  ["Uka", "Младший брат", "Younger brother"],
  ["Singil", "Младшая сестра", "Younger sister"],
  ["Bobo", "Дедушка", "Grandfather"],
  ["Buvi", "Бабушка", "Grandmother"],
  ["Oila", "Семья", "Family"],
  ["Bola", "Ребёнок", "Child"],
  ["Kecha", "Вчера", "Yesterday"],
  ["Ertalab", "Утро", "Morning"],
  ["Kechqurun", "Вечер", "Evening"],
  ["Tun", "Ночь", "Night"],
  ["Soat", "Час", "Hour"],
  ["Vaqt", "Время", "Time"],
  ["Hafta", "Неделя", "Week"],
  ["Oy", "Месяц", "Month"],
  ["Yil", "Год", "Year"],
  ["Dushanba", "Понедельник", "Monday"],
  ["Seshanba", "Вторник", "Tuesday"],
  ["Chorshanba", "Среда", "Wednesday"],
  ["Payshanba", "Четверг", "Thursday"],
  ["Juma", "Пятница", "Friday"],
  ["Shanba", "Суббота", "Saturday"],
  ["Yakshanba", "Воскресенье", "Sunday"],
  ["Bahor", "Весна", "Spring"],
  ["Yoz", "Лето", "Summer"],
  ["Kuz", "Осень", "Autumn"],
  ["Qish", "Зима", "Winter"],
  ["Quyosh", "Солнце", "Sun"],
  ["Oy (osmon)", "Луна", "Moon"],
  ["Yulduz", "Звезда", "Star"],
  ["Yomg‘ir", "Дождь", "Rain"],
  ["Qor", "Снег", "Snow"],
  ["Shamol", "Ветер", "Wind"],
  ["Bulut", "Облако", "Cloud"],
  ["Non", "Хлеб", "Bread"],
  ["Olma", "Яблоко", "Apple"],
  ["Banan", "Банан", "Banana"],
  ["Sut", "Молоко", "Milk"],
  ["Choy", "Чай", "Tea"],
  ["Sharbat", "Сок", "Juice"],
  ["Daftarning varog‘i", "Страница", "Page"],
  ["Qalam", "Карандаш", "Pencil"],
  ["Maktab", "Школа", "School"],
  ["Sinf", "Класс", "Classroom"],
  ["Ustoz", "Учитель", "Teacher"],
  ["Talaba", "Студент", "Student"],
  ["Uy", "Дом", "House"],
  ["Eshik", "Дверь", "Door"],
  ["Deraza", "Окно", "Window"],
  ["Stol", "Стол", "Table"],
  ["Stul", "Стул", "Chair"],
  ["Mushuk", "Кошка", "Cat"],
  ["It", "Собака", "Dog"],
  ["Ot", "Лошадь", "Horse"],
  ["Qush", "Птица", "Bird"],
  ["Baliq", "Рыба", "Fish"],
  ["Shahar", "Город", "City"],
  ["Qishloq", "Деревня", "Village"],
  ["Poyezd", "Поезд", "Train"],
  ["Samolyot", "Самолёт", "Airplane"],
  ["Mashina", "Машина", "Car"],
  ["Velosiped", "Велосипед", "Bicycle"],
  ["O‘qish", "Читать", "Read"],
  ["Yozish", "Писать", "Write"],
  ["Gapirish", "Говорить", "Speak"],
  ["Eshitish", "Слушать", "Listen"],
  ["Ko‘rish", "Видеть", "See"],
  ["Bilish", "Знать", "Know"],
  ["O‘rganish", "Учить", "Learn"],
  ["Yordam", "Помощь", "Help"],
  ["Ish", "Работа", "Work"],
  ["Orzu", "Мечта", "Dream"]
].map(([uz, ru, en], idx) => ({
  uz,
  ru,
  en,
  example: `${idx + 13}-dars: ${uz} · ${ru} · ${en}`
}));

const WORDS = [...BASE_WORDS, ...EXTRA_100_LESSONS];

const SPEECH_CODES = {
  uz: "uz-UZ",
  ru: "ru-RU",
  en: "en-US"
};

const LANG_LABELS = {
  uz: "O‘ZBEK",
  ru: "РУССКИЙ",
  en: "ENGLISH"
};

let currentLang = "uz";
let currentIndex = 0;
let xp = 0;
let streak = 0;
let quizTargetIndex = 0;

const htmlEl = document.documentElement;
const themeToggle = document.getElementById("themeToggle");
const themeIcon = document.getElementById("themeIcon");
const themeText = document.getElementById("themeText");

const langTabs = document.querySelectorAll(".lang-tab");
const xpValue = document.getElementById("xpValue");
const streakValue = document.getElementById("streakValue");
const cardCounter = document.getElementById("cardCounter");

const flashcard = document.getElementById("flashcard");
const sourceLangBadge = document.getElementById("sourceLangBadge");
const targetLangBadge = document.getElementById("targetLangBadge");
const frontWord = document.getElementById("frontWord");
const frontHint = document.getElementById("frontHint");
const translationsList = document.getElementById("translationsList");
const exampleLine = document.getElementById("exampleLine");

const prevBtn = document.getElementById("prevBtn");
const flipBtn = document.getElementById("flipBtn");
const nextBtn = document.getElementById("nextBtn");
const speakFrontBtn = document.getElementById("speakFrontBtn");
const speakBackBtn = document.getElementById("speakBackBtn");

const quizDirection = document.getElementById("quizDirection");
const quizPrompt = document.getElementById("quizPrompt");
const quizOptions = document.getElementById("quizOptions");
const quizResult = document.getElementById("quizResult");

function setTheme(theme) {
  htmlEl.setAttribute("data-theme", theme);
  localStorage.setItem("tilflash_theme", theme);
  if (theme === "dark") {
    themeIcon.textContent = "☀️";
    themeText.textContent = "Yorug‘";
  } else {
    themeIcon.textContent = "🌙";
    themeText.textContent = "Qorong‘u";
  }
}

function speak(text, langCode) {
  if (!("speechSynthesis" in window) || !text) return;
  window.speechSynthesis.cancel();
  const utter = new SpeechSynthesisUtterance(text);
  utter.lang = SPEECH_CODES[langCode] || "en-US";
  window.speechSynthesis.speak(utter);
}

function updateStats() {
  xpValue.textContent = String(xp);
  streakValue.textContent = String(streak);
  cardCounter.textContent = `${currentIndex + 1} / ${WORDS.length}`;
}

function renderCard() {
  const item = WORDS[currentIndex];
  flashcard.classList.remove("flipped");
  sourceLangBadge.textContent = LANG_LABELS[currentLang];
  targetLangBadge.textContent = "TARJIMALAR";
  frontWord.textContent = item[currentLang];
  frontHint.textContent = "Tarjimasini ko‘rish uchun kartochkani bosing";

  const otherLangs = ["uz", "ru", "en"].filter((code) => code !== currentLang);
  translationsList.innerHTML = otherLangs
    .map(
      (code) => `
      <div class="translation-row">
        <span class="translation-lang">${LANG_LABELS[code]}</span>
        <span class="translation-text">${item[code]}</span>
      </div>
    `
    )
    .join("");

  exampleLine.textContent = item.example;
  updateStats();
}

function pickQuizLang() {
  const others = ["uz", "ru", "en"].filter((code) => code !== currentLang);
  return others[0];
}

function renderQuiz() {
  quizResult.textContent = "";
  quizOptions.innerHTML = "";

  const answerLang = pickQuizLang();
  quizDirection.textContent = `${LANG_LABELS[currentLang]} → ${LANG_LABELS[answerLang]}`;

  quizTargetIndex = Math.floor(Math.random() * WORDS.length);
  const targetItem = WORDS[quizTargetIndex];
  quizPrompt.textContent = `“${targetItem[currentLang]}” so‘zining ${LANG_LABELS[answerLang]} tarjimasi qaysi?`;

  const pool = new Set([targetItem[answerLang]]);
  while (pool.size < 4) {
    const randItem = WORDS[Math.floor(Math.random() * WORDS.length)];
    pool.add(randItem[answerLang]);
  }

  const options = Array.from(pool).sort(() => Math.random() - 0.5);

  options.forEach((optText) => {
    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = "option-btn";
    btn.textContent = optText;
    btn.addEventListener("click", () => {
      const all = quizOptions.querySelectorAll(".option-btn");
      all.forEach((b) => {
        b.disabled = true;
      });

      if (optText === targetItem[answerLang]) {
        btn.classList.add("correct");
        xp += 10;
        streak += 1;
        quizResult.style.color = "var(--success)";
        quizResult.textContent = "To‘g‘ri! +10 XP";
      } else {
        btn.classList.add("wrong");
        all.forEach((b) => {
          if (b.textContent === targetItem[answerLang]) {
            b.classList.add("correct");
          }
        });
        streak = 0;
        quizResult.style.color = "var(--danger)";
        quizResult.textContent = `Noto‘g‘ri. To‘g‘ri javob: ${targetItem[answerLang]}`;
      }

      updateStats();
      setTimeout(renderQuiz, 1200);
    });
    quizOptions.appendChild(btn);
  });
}

themeToggle.addEventListener("click", () => {
  const next = htmlEl.getAttribute("data-theme") === "dark" ? "light" : "dark";
  setTheme(next);
});

langTabs.forEach((tab) => {
  tab.addEventListener("click", () => {
    langTabs.forEach((t) => t.classList.remove("active"));
    tab.classList.add("active");
    currentLang = tab.dataset.lang;
    renderCard();
    renderQuiz();
  });
});

flashcard.addEventListener("click", (e) => {
  if (e.target.closest(".audio-btn")) return;
  flashcard.classList.toggle("flipped");
});

flipBtn.addEventListener("click", () => {
  flashcard.classList.toggle("flipped");
});

prevBtn.addEventListener("click", () => {
  currentIndex = (currentIndex - 1 + WORDS.length) % WORDS.length;
  renderCard();
});

nextBtn.addEventListener("click", () => {
  currentIndex = (currentIndex + 1) % WORDS.length;
  renderCard();
});

speakFrontBtn.addEventListener("click", (e) => {
  e.stopPropagation();
  speak(WORDS[currentIndex][currentLang], currentLang);
});

speakBackBtn.addEventListener("click", (e) => {
  e.stopPropagation();
  const answerLang = pickQuizLang();
  speak(WORDS[currentIndex][answerLang], answerLang);
});

const savedTheme = localStorage.getItem("tilflash_theme") || "light";
setTheme(savedTheme);
renderCard();
renderQuiz();