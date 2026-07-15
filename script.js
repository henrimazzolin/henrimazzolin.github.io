const languageButtons = document.querySelectorAll("[data-language]");
const translatedElements = document.querySelectorAll(".bilingual");

function setLanguage(language) {
  document.documentElement.lang = language === "pt" ? "pt-BR" : "en";

  translatedElements.forEach((element) => {
    element.textContent = element.dataset[language];
  });

  languageButtons.forEach((button) => {
    const active = button.dataset.language === language;
    button.classList.toggle("active", active);
    button.setAttribute("aria-pressed", String(active));
  });

  localStorage.setItem("portfolio-language", language);
}

languageButtons.forEach((button) => {
  button.addEventListener("click", () => setLanguage(button.dataset.language));
});

if (!window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
  let frame = 0;
  window.addEventListener("scroll", () => {
    if (frame) return;
    frame = requestAnimationFrame(() => {
      document.documentElement.style.setProperty("--scroll-shift", `${window.scrollY * -0.055}px`);
      frame = 0;
    });
  }, { passive: true });
}

const savedLanguage = localStorage.getItem("portfolio-language");
setLanguage(savedLanguage === "en" ? "en" : "pt");
