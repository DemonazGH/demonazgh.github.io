(() => {
  "use strict";

  function initializeFilters() {
    const controls = document.getElementById("project-filters");
    const projects = [...document.querySelectorAll("[data-category]")];
    const status = document.getElementById("filter-status");
    if (!controls || !projects.length) return;

    const buttons = [...controls.querySelectorAll("[data-filter]")];
    if (!buttons.length) return;

    function selectFilter(selectedButton, announce) {
      const filter = selectedButton.dataset.filter;
      let visibleCount = 0;

      projects.forEach((project) => {
        const visible = filter === "all" || project.dataset.category === filter;
        project.hidden = !visible;
        if (visible) visibleCount += 1;
      });

      buttons.forEach((button) => {
        button.setAttribute("aria-pressed", String(button === selectedButton));
      });

      if (status && announce) {
        const category =
          filter === "all"
            ? ""
            : filter === "learning"
              ? " learning"
              : " data tool";
        status.textContent = `Showing ${visibleCount}${category} project${visibleCount === 1 ? "" : "s"}.`;
      }
    }

    buttons.forEach((button) => {
      button.addEventListener("click", () => selectFilter(button, true));
    });

    const initialButton =
      buttons.find((button) => button.dataset.filter === "all") || buttons[0];
    selectFilter(initialButton, false);
    controls.hidden = false;
  }

  function initializeWordDemo() {
    const next = document.getElementById("next-word");
    const term = document.getElementById("word-term");
    const translation = document.getElementById("word-translation");
    const language = document.getElementById("word-language");
    const counter = document.getElementById("word-counter");
    if (!next || !term || !translation || !language || !counter) return;

    const words = [
      {
        term: "serendipity",
        translation: "a happy discovery",
        language: "EN → EN",
      },
      { term: "apprendre", translation: "to learn", language: "FR → EN" },
      { term: "spokój", translation: "calm", language: "PL → EN" },
    ];
    let currentIndex = 0;

    function renderWord() {
      const word = words[currentIndex];
      term.textContent = word.term;
      translation.textContent = word.translation;
      language.textContent = word.language;
      counter.textContent = `${String(currentIndex + 1).padStart(2, "0")} / ${String(words.length).padStart(2, "0")}`;
    }

    next.addEventListener("click", () => {
      currentIndex = (currentIndex + 1) % words.length;
      renderWord();
    });
    renderWord();
    next.hidden = false;
  }

  function initializeArticleDemo() {
    const demo = document.getElementById("article-demo");
    const options = document.getElementById("article-options");
    const blank = document.getElementById("article-blank");
    const feedback = document.getElementById("article-feedback");
    if (!demo || !blank || !feedback) return;

    const buttons = [...demo.querySelectorAll("[data-answer]")];
    if (!buttons.length) return;

    const explanations = {
      a: "Almost. “Engineer” starts with a vowel sound, so use “an”.",
      an: "Exactly. “Engineer” starts with a vowel sound.",
      the: "For a profession introduced this way, use “an”: she is an engineer.",
      none: "A singular, countable profession needs an article here. Try “an”.",
    };

    buttons.forEach((button) => {
      button.setAttribute("aria-pressed", "false");
      button.addEventListener("click", () => {
        const answer = button.dataset.answer;
        if (!Object.hasOwn(explanations, answer)) return;

        const state = answer === "an" ? "correct" : "incorrect";
        buttons.forEach((choice) => {
          const selected = choice === button;
          choice.setAttribute("aria-pressed", String(selected));
          if (selected) choice.dataset.state = state;
          else delete choice.dataset.state;
        });

        demo.dataset.state = state;
        blank.textContent = answer === "none" ? "—" : answer;
        feedback.textContent = explanations[answer];
      });
    });
    if (options) options.hidden = false;
  }

  function initializeCsvDemo() {
    const demo = document.getElementById("csv-demo");
    const toggle = document.getElementById("csv-toggle");
    const summary = document.getElementById("csv-summary");
    if (!demo || !toggle || !summary) return;
    const label =
      [...toggle.childNodes].find((node) => node.nodeType === Node.TEXT_NODE) ||
      toggle.insertBefore(document.createTextNode(""), toggle.firstChild);

    function renderChanges(showChanges) {
      demo.classList.toggle("show-changes", showChanges);
      toggle.setAttribute("aria-pressed", String(showChanges));
      label.textContent = showChanges ? "Show baseline " : "Show changes ";
      summary.textContent = showChanges
        ? "Preview · 2 changes to review"
        : "Baseline · 3 products";
    }

    toggle.addEventListener("click", () => {
      renderChanges(!demo.classList.contains("show-changes"));
    });
    renderChanges(false);
    toggle.hidden = false;
  }

  function initializePage() {
    initializeFilters();
    initializeWordDemo();
    initializeArticleDemo();
    initializeCsvDemo();

    const year = document.getElementById("year");
    if (year) year.textContent = String(new Date().getFullYear());

    const header = document.querySelector(".site-header");
    if (header) {
      const updateHeader = () =>
        header.classList.toggle("is-scrolled", window.scrollY > 16);
      window.addEventListener("scroll", updateHeader, { passive: true });
      updateHeader();
    }
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", initializePage, {
      once: true,
    });
  } else {
    initializePage();
  }
})();
