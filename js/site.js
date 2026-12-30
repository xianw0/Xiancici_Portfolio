const projects = [
  {
    title: "A Day Without Gravity",
    cardTitle: "A Day Without<br>Gravity",
    category: "GameJam 2026 · Endless Runner",
    cardCategory: "Game Jam 2026 · Endless Runner",
    image: "assets/projects/gravity-gameplay.webp",
    imageAlt: "Gameplay screen from A Day Without Gravity showing an upside-down runner in a purple spacecraft.",
    description: "A purple-lit runner moving through the inside of a spacecraft. The supplied portfolio identifies it as an Endless Runner for GameJam 2026.",
    facts: [["Collection", "GameJam 2026"], ["Format", "Endless Runner"]],
    gallery: [
      { src: "assets/projects/gravity-title-screen.webp", alt: "A Day Without Gravity title screen, with menu buttons inside a purple spacecraft." },
      { src: "assets/projects/gravity-gameplay.webp", alt: "A Day Without Gravity gameplay, with an inverted runner inside a spacecraft." },
    ],
  },
  {
    title: "Character Concepts",
    cardTitle: "Character<br>Concepts",
    category: "Game character design · Concept art",
    cardCategory: "Character design · Concept art",
    image: "assets/projects/debasser-golem.webp",
    imageAlt: "Fantasy golem character concept art by Xian Cici.",
    description: "Fantasy character concepts from the portfolio, including Debasser, the Frequency Breaker, and Anchun, the Un-Tuner Golem. The wider collection also includes the Silent Guardian of the Resonant Staff and the Myutter, a Spectral Sound Disruptor.",
    facts: [["Collection", "Game Character Designs"], ["Shown as", "Concept art"]],
    gallery: [
      { src: "assets/projects/debasser-golem.webp", alt: "Debasser, the Frequency-Breaking Golem character concept." },
      { src: "assets/projects/anchun-golem.webp", alt: "Anchun, the Un-Tuner Golem character concept." },
      { src: "assets/projects/debasser.webp", alt: "Debasser, the Frequency Breaker character illustration." },
      { src: "assets/projects/myutter.webp", alt: "Myutter, the Spectral Sound Disruptor character illustration." },
      { src: "assets/artworks/silent-guardian.webp", alt: "Silent Guardian of the Resonant Staff character illustration." },
    ],
  },
  {
    title: "Top Unwrap",
    cardTitle: "Top Unwrap",
    category: "First Scratch Game · Tap endlessly and unlock the Gift!",
    cardCategory: "First Scratch Game",
    image: "assets/projects/top-unwrap-gift.webp",
    imageAlt: "Top Unwrap game screen showing a cat with a glowing present.",
    description: "A gift-centered game shown through its title screen and in-game scenes. The portfolio labels it “First Scratch Game” and includes the line “Tap endlessly and unlock the Gift!”",
    facts: [["Portfolio section", "First Scratch Game"], ["Screen title", "Top Unwrap"]],
    gallery: [
      { src: "assets/projects/top-unwrap-title.webp", alt: "Top Unwrap title screen in a timber room, with a present at the center." },
      { src: "assets/projects/top-unwrap-gift.webp", alt: "Warm, gift-opening game scene from Top Unwrap." },
      { src: "assets/projects/top-unwrap-gameplay.webp", alt: "Top Unwrap gameplay screen with a present and a gift counter." },
      { src: "assets/projects/top-unwrap-poster.webp", alt: "A softly glowing present artwork from the Top Unwrap portfolio page." },
    ],
  },
  {
    title: "Stargazer",
    cardTitle: "Stargazer",
    category: "Game poster",
    cardCategory: "Game poster",
    image: "assets/projects/stargazer-poster.webp",
    imageAlt: "Stargazer game poster with a planetary emblem in warm gold against a deep blue sky.",
    description: "Poster artwork from the Game Posters section of the supplied portfolio. The poster centers on a small golden planetary sigil against a quiet night sky.",
    facts: [["Collection", "Game Posters"], ["Artwork", "Stargazer poster"]],
    gallery: [{ src: "assets/projects/stargazer-poster.webp", alt: "Stargazer poster artwork, showing its gold planetary emblem and dark star field." }],
  },
];

const stage = document.querySelector("#carousel-stage");
const dots = document.querySelector("#carousel-dots");
const count = document.querySelector("#carousel-count");
const dialog = document.querySelector("#project-dialog");
const menuToggle = document.querySelector(".menu-toggle");
const siteNav = document.querySelector("#site-nav");
const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
let selectedProject = 0;
let selectedGalleryImage = 0;
let focusReturnTarget = null;
let toastTimeout;

function paddedNumber(number) {
  return String(number).padStart(2, "0");
}

function createProjectCard(project, index, position) {
  const card = document.createElement("button");
  const selected = position === "current";
  const projectNumber = paddedNumber(index + 1);
  const direction = position === "previous" ? "previous" : position === "next" ? "next" : "current";

  card.type = "button";
  card.className = `project-card${selected ? " project-card--selected" : ""}`;
  card.dataset.cardIndex = String(index);
  card.dataset.position = position;
  card.setAttribute(
    "aria-label",
    selected
      ? `Open ${project.title} project details`
      : `Show ${project.title}, project ${projectNumber} of ${projects.length}`,
  );
  if (selected) card.setAttribute("aria-haspopup", "dialog");

  const frame = document.createElement("span");
  frame.className = "project-card__frame";
  const image = document.createElement("img");
  image.src = project.image;
  image.alt = "";
  image.loading = position === "current" ? "eager" : "lazy";
  image.decoding = "async";
  image.setAttribute("aria-hidden", "true");
  const wash = document.createElement("span");
  wash.className = "project-card__wash";
  const numberLabel = document.createElement("span");
  numberLabel.className = "project-card__number";
  numberLabel.textContent = projectNumber;
  const explore = document.createElement("span");
  explore.className = "project-card__open";
  explore.innerHTML = selected ? 'Discover <span aria-hidden="true">↗</span>' : 'Explore <span aria-hidden="true">↗</span>';
  frame.append(image, wash, numberLabel, explore);

  const caption = document.createElement("span");
  caption.className = "project-card__caption";
  const category = document.createElement("span");
  category.className = "project-card__category";
  category.textContent = project.cardCategory;
  const title = document.createElement("span");
  title.className = "project-card__title";
  title.innerHTML = project.cardTitle;
  caption.append(category, title);
  card.append(frame, caption);

  card.addEventListener("click", () => {
    if (direction === "current") {
      openProject(index, card);
    } else {
      selectProject(index);
    }
  });
  return card;
}

function renderCarousel() {
  const previousIndex = (selectedProject - 1 + projects.length) % projects.length;
  const nextIndex = (selectedProject + 1) % projects.length;
  stage.replaceChildren(
    createProjectCard(projects[previousIndex], previousIndex, "previous"),
    createProjectCard(projects[selectedProject], selectedProject, "current"),
    createProjectCard(projects[nextIndex], nextIndex, "next"),
  );
  stage.setAttribute(
    "aria-label",
    `${projects[selectedProject].title} selected, project ${selectedProject + 1} of ${projects.length}`,
  );
  count.innerHTML = `${paddedNumber(selectedProject + 1)} <i>/</i> ${paddedNumber(projects.length)}`;

  dots.replaceChildren();
  projects.forEach((project, index) => {
    const dot = document.createElement("button");
    dot.type = "button";
    dot.className = "carousel-dot";
    dot.setAttribute("aria-label", `Show ${project.title}, project ${index + 1} of ${projects.length}`);
    dot.setAttribute("aria-current", String(index === selectedProject));
    dot.addEventListener("click", () => selectProject(index));
    dots.append(dot);
  });
}

function selectProject(index) {
  selectedProject = (index + projects.length) % projects.length;
  renderCarousel();
}

function setGalleryImage(index) {
  const project = projects[selectedProject];
  selectedGalleryImage = (index + project.gallery.length) % project.gallery.length;
  const image = document.querySelector("#dialog-image");
  const details = project.gallery[selectedGalleryImage];
  image.classList.add("is-changing");
  window.setTimeout(() => {
    image.src = details.src;
    image.alt = details.alt;
    image.classList.remove("is-changing");
  }, reducedMotion.matches ? 0 : 100);
  document.querySelector("#dialog-gallery-count").textContent = `${paddedNumber(selectedGalleryImage + 1)} / ${paddedNumber(project.gallery.length)}`;
}

function fillProjectDialog() {
  const project = projects[selectedProject];
  document.querySelector("#dialog-category").textContent = project.category;
  document.querySelector("#dialog-index").textContent = `${paddedNumber(selectedProject + 1)} / ${paddedNumber(projects.length)}  ·  SELECTED WORK`;
  document.querySelector("#dialog-title").textContent = project.title;
  document.querySelector("#dialog-description").textContent = project.description;
  const facts = document.querySelector("#dialog-facts");
  facts.replaceChildren();
  project.facts.forEach(([label, value]) => {
    const row = document.createElement("dl");
    row.className = "dialog-fact";
    const term = document.createElement("dt");
    term.textContent = label;
    const definition = document.createElement("dd");
    definition.textContent = value;
    row.append(term, definition);
    facts.append(row);
  });
  setGalleryImage(0);
}

function openProject(index, trigger) {
  selectedProject = index;
  renderCarousel();
  focusReturnTarget = stage.querySelector(".project-card--selected") ?? trigger;
  fillProjectDialog();
  dialog.showModal();
  document.body.classList.add("dialog-open");
  document.querySelector(".dialog-close").focus({ preventScroll: true });
}

function closeProject() {
  if (dialog.open) dialog.close();
}

document.querySelectorAll("[data-carousel]").forEach((button) => {
  button.addEventListener("click", () => {
    const direction = button.dataset.carousel === "next" ? 1 : -1;
    selectProject(selectedProject + direction);
  });
});

document.querySelectorAll("[data-gallery]").forEach((button) => {
  button.addEventListener("click", () => {
    const direction = button.dataset.gallery === "next" ? 1 : -1;
    setGalleryImage(selectedGalleryImage + direction);
  });
});

document.querySelector(".dialog-close").addEventListener("click", closeProject);
document.querySelector("#dialog-image").addEventListener("click", () => setGalleryImage(selectedGalleryImage + 1));
dialog.querySelector("#dialog-next").addEventListener("click", () => {
  selectProject(selectedProject + 1);
  focusReturnTarget = stage.querySelector(".project-card--selected");
  fillProjectDialog();
});
dialog.addEventListener("click", (event) => {
  if (event.target === dialog) closeProject();
});
dialog.addEventListener("close", () => {
  document.body.classList.remove("dialog-open");
  if (focusReturnTarget?.isConnected) focusReturnTarget.focus({ preventScroll: true });
  focusReturnTarget = null;
});

document.querySelectorAll(".practice-item__toggle").forEach((toggle) => {
  toggle.addEventListener("click", () => {
    const wasOpen = toggle.getAttribute("aria-expanded") === "true";
    document.querySelectorAll(".practice-item__toggle").forEach((other) => {
      other.setAttribute("aria-expanded", "false");
      document.querySelector(`#${other.getAttribute("aria-controls")}`).hidden = true;
    });
    if (!wasOpen) {
      toggle.setAttribute("aria-expanded", "true");
      document.querySelector(`#${toggle.getAttribute("aria-controls")}`).hidden = false;
    }
  });
});

menuToggle.addEventListener("click", () => {
  const isOpen = menuToggle.getAttribute("aria-expanded") === "true";
  menuToggle.setAttribute("aria-expanded", String(!isOpen));
  menuToggle.setAttribute("aria-label", isOpen ? "Open navigation" : "Close navigation");
  siteNav.classList.toggle("is-open", !isOpen);
});
siteNav.querySelectorAll("a").forEach((link) => {
  link.addEventListener("click", () => {
    menuToggle.setAttribute("aria-expanded", "false");
    menuToggle.setAttribute("aria-label", "Open navigation");
    siteNav.classList.remove("is-open");
  });
});

const revealObserver = new IntersectionObserver(
  (entries, observer) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("is-visible");
        observer.unobserve(entry.target);
      }
    });
  },
  { threshold: 0.12, rootMargin: "0px 0px -6% 0px" },
);
document.querySelectorAll("[data-reveal], .section-topline").forEach((element) => revealObserver.observe(element));

const navLinks = [...siteNav.querySelectorAll("[data-nav]")];
const sectionObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) return;
      navLinks.forEach((link) => {
        if (link.dataset.nav === entry.target.dataset.section) {
          link.setAttribute("aria-current", "location");
        } else {
          link.removeAttribute("aria-current");
        }
      });
    });
  },
  { threshold: 0.42 },
);
document.querySelectorAll("[data-section]").forEach((section) => sectionObserver.observe(section));

const pointerSupported = window.matchMedia("(hover: hover) and (pointer: fine)").matches && !reducedMotion.matches;
if (pointerSupported) {
  const pointerOrb = document.querySelector(".pointer-orb");
  const hero = document.querySelector(".hero");
  const heroArt = document.querySelector(".hero__art");
  const heroSigil = document.querySelector(".hero__sigil");
  let pointerFrame = 0;
  let pointerX = 0;
  let pointerY = 0;

  document.addEventListener("pointermove", (event) => {
    pointerX = event.clientX;
    pointerY = event.clientY;
    if (pointerFrame) return;
    pointerFrame = window.requestAnimationFrame(() => {
      pointerOrb.style.left = `${pointerX}px`;
      pointerOrb.style.top = `${pointerY}px`;
      if (hero.getBoundingClientRect().bottom > 0 && hero.getBoundingClientRect().top < innerHeight) {
        const relativeX = (pointerX / innerWidth - 0.5) * 13;
        const relativeY = (pointerY / innerHeight - 0.5) * 12;
        hero.style.setProperty("--pointer-x", `${relativeX}px`);
        hero.style.setProperty("--pointer-y", `${relativeY}px`);
        heroSigil.style.setProperty("--sigil-x", `${relativeX * -0.28}px`);
        heroSigil.style.setProperty("--sigil-y", `${relativeY * -0.28}px`);
      }
      pointerFrame = 0;
    });
  });
  document.body.addEventListener("pointerenter", () => document.body.classList.add("has-pointer"));
  document.addEventListener("pointerleave", () => document.body.classList.remove("has-pointer"));

  document.querySelectorAll(".magnetic").forEach((button) => {
    button.addEventListener("pointermove", (event) => {
      const bounds = button.getBoundingClientRect();
      const x = (event.clientX - bounds.left) / bounds.width - 0.5;
      const y = (event.clientY - bounds.top) / bounds.height - 0.5;
      button.style.transform = `translate3d(${x * 8}px, ${y * 6}px, 0)`;
    });
    button.addEventListener("pointerleave", () => { button.style.transform = ""; });
  });

  let scrollFrame = 0;
  window.addEventListener("scroll", () => {
    if (scrollFrame) return;
    scrollFrame = window.requestAnimationFrame(() => {
      const y = Math.min(window.scrollY, innerHeight);
      hero.style.setProperty("--scroll-drift", `${y * 0.045}px`);
      scrollFrame = 0;
    });
  }, { passive: true });
}

renderCarousel();
