"use strict";

const root = document.documentElement;
const themeToggle = document.querySelector(".theme-toggle");
const navigation = document.querySelector(".navigation");
const menuToggle = document.querySelector(".menu-toggle");
const dropdowns = [...navigation.querySelectorAll("details")];

function applyTheme(theme) {
  root.dataset.theme = theme;
  themeToggle.setAttribute("aria-pressed", String(theme === "dark"));
}

try {
  applyTheme(localStorage.getItem("tax-velocity-theme") === "dark" ? "dark" : "light");
} catch {
  applyTheme("light");
}

themeToggle.addEventListener("click", () => {
  const theme = root.dataset.theme === "dark" ? "light" : "dark";
  applyTheme(theme);
  try {
    localStorage.setItem("tax-velocity-theme", theme);
  } catch {
    // The selected theme still works when browser storage is unavailable.
  }
});

function setMenu(open) {
  navigation.classList.toggle("is-open", open);
  menuToggle.setAttribute("aria-expanded", String(open));
  menuToggle.setAttribute("aria-label", open ? "Close navigation" : "Open navigation");
  if (!open) dropdowns.forEach(dropdown => { dropdown.open = false; });
}

menuToggle.addEventListener("click", () => {
  setMenu(menuToggle.getAttribute("aria-expanded") === "false");
});

dropdowns.forEach(dropdown => {
  dropdown.addEventListener("toggle", () => {
    if (dropdown.open) {
      dropdowns.filter(other => other !== dropdown).forEach(other => { other.open = false; });
    }
  });
});

const compactLayout = matchMedia("(max-width: 850px)");
compactLayout.addEventListener("change", () => setMenu(false));

const reducedMotion = matchMedia("(prefers-reduced-motion: reduce)");

const pendingMotionObservers = [];
let scrollMotionStarted = false;

function observeScrollMotion(targets, callback, options) {
  const observer = new IntersectionObserver(callback, options);
  const observe = () => targets.forEach(target => observer.observe(target));
  if (scrollMotionStarted) observe();
  else pendingMotionObservers.push(observe);
}

function startScrollMotion() {
  if (window.scrollY <= 0) return;
  window.removeEventListener("scroll", startScrollMotion);
  scrollMotionStarted = true;
  root.classList.add("has-scroll-motion");
  pendingMotionObservers.splice(0).forEach(observe => observe());
}

window.addEventListener("scroll", startScrollMotion, { passive: true });
startScrollMotion();

const prepVisual = document.querySelector(".prep-visual");
observeScrollMotion([prepVisual], ([entry]) => {
  if (entry.intersectionRatio >= .4) prepVisual.classList.add("is-entering");
  else if (entry.intersectionRatio < .05) prepVisual.classList.remove("is-entering");
}, { threshold: [.05, .4] });

function prepareMetricCounter(term) {
  const final = term.textContent;
  const [, number, suffix] = final.match(/^(\d+(?:\.\d+)?)(.*)$/);
  const visual = document.createElement("span");
  visual.setAttribute("aria-hidden", "true");
  visual.textContent = final;
  const label = document.createElement("span");
  label.className = "sr-only";
  label.textContent = final;
  term.replaceChildren(visual, label);
  return { final, visual, suffix, value: Number(number), decimals: number.split(".")[1]?.length ?? 0, inView: false, frame: undefined };
}

const metricCounters = new Map([...document.querySelectorAll(".metrics-grid dt")].map(term => [term, prepareMetricCounter(term)]));

function animateMetricCounter(counter) {
  const { final, visual, suffix, value, decimals } = counter;
  const started = performance.now();
  function count(now) {
    const progress = reducedMotion.matches ? 1 : Math.min(1, (now - started) / 1350);
    const eased = 1 - (1 - progress) ** 3;
    visual.textContent = progress === 1 ? final : (value * eased).toFixed(decimals) + suffix;
    if (progress < 1) counter.frame = requestAnimationFrame(count);
  }
  count(started);
}

observeScrollMotion([...metricCounters.keys()], entries => {
  entries.forEach(({ target, intersectionRatio }) => {
    const counter = metricCounters.get(target);
    if (intersectionRatio >= .9 && !counter.inView) {
      counter.inView = true;
      if (!reducedMotion.matches) animateMetricCounter(counter);
    } else if (intersectionRatio < .03) {
      counter.inView = false;
      cancelAnimationFrame(counter.frame);
      counter.visual.textContent = counter.final;
    }
  });
}, { threshold: [.03, .9] });

const comparison = document.querySelector(".comparison");
observeScrollMotion([comparison], ([entry]) => {
  comparison.classList.toggle("is-in-view", entry.intersectionRatio >= .15);
}, { threshold: .15 });

const pilotChecklistItems = [...document.querySelectorAll("#pilot .check-list li")];
observeScrollMotion(pilotChecklistItems, entries => {
  let delay = 320;
  entries.forEach(({ target, intersectionRatio }) => {
    if (intersectionRatio < .05) {
      target.classList.remove("is-revealing");
    } else if (intersectionRatio >= .95 && !target.classList.contains("is-revealing")) {
      target.style.setProperty("--checklist-delay", `${delay}ms`);
      target.classList.add("is-revealing");
      delay += 250;
    }
  });
}, { threshold: [.05, .95] });

const workflow = document.querySelector(".workflow");
observeScrollMotion([workflow], ([entry]) => {
  if (entry.intersectionRatio >= .2) workflow.classList.add("is-running");
  else if (entry.intersectionRatio < .03) workflow.classList.remove("is-running");
}, { threshold: [.03, .2] });

const formCards = [...document.querySelector(".form-grid").children];
formCards.forEach((card, index) => card.style.setProperty("--form-reveal-order", index));
observeScrollMotion(formCards, entries => {
  entries.forEach(({ target, intersectionRatio }) => {
    if (intersectionRatio >= .25) target.classList.add("is-revealing");
    else if (intersectionRatio < .03) target.classList.remove("is-revealing");
  });
}, { threshold: [.03, .25] });

const questions = {
  upload: {
    title: "What documents can I upload?",
    answer: "The workflow shown on this page includes W-2s, 1099s, and Schedule K-1s. Explore supported forms or discuss your firm’s document types during a demo.",
  },
  validation: {
    title: "How does validation work?",
    answer: "Tax Velocity shows confidence scores for extracted fields and flags differences for review. A CPA can compare the values against the source documents, make adjustments, and record decisions.",
  },
  workflow: {
    title: "What does the CPA workflow look like?",
    answer: "The agent prepares a draft return from your inputs. A CPA checks line items and flagged differences, records any changes, then signs off with a review history.",
  }
};

function makeLink(label, href) {
  const link = document.createElement("a");
  link.textContent = label;
  link.href = href;
  return link;
}

const features = {
  intelligence: {
    title: "AI Document Intelligence",
    subtitle: "Confidence scores and field validation"
  },
  preparation: {
    title: "AI Tax Preparation",
    subtitle: "From source documents to a draft return"
  },
  research: {
    title: "AI Tax Research Assistant",
    subtitle: "Look up workflow information during review"
  },
  validation: {
    title: "Data Validation & Review",
    subtitle: "Resolve differences and record the review"
  }
};

const featureButtons = [...document.querySelectorAll("[data-feature]")];
const featureTitle = document.querySelector("#feature-title");
const featureSubtitle = document.querySelector("#feature-subtitle");
const featureScreenshots = document.querySelectorAll("[data-feature-screenshot]");
const featurePanel = document.querySelector("#feature-detail");
const featureGrid = document.querySelector(".features-grid");
const featureInterval = 3000;
let featureIndex = 0;
let featuresInView = false;
let featureTimer;

function showFeature(index, manual = false) {
  featureIndex = index;
  const button = featureButtons[index];
  const key = button.dataset.feature;
  const feature = features[key];
  featurePanel.setAttribute("aria-live", manual ? "polite" : "off");
  featureButtons.forEach(item => item.setAttribute("aria-pressed", String(item === button)));
  featureTitle.textContent = feature.title;
  featureSubtitle.textContent = feature.subtitle;
  featureScreenshots.forEach(image => {
    image.hidden = image.dataset.featureScreenshot !== key;
  });
}

function scheduleFeatureRotation() {
  window.clearTimeout(featureTimer);
  if (!featuresInView || reducedMotion.matches || document.hidden) return;
  featureTimer = window.setTimeout(() => {
    if (!document.querySelector("dialog[open]")) {
      showFeature((featureIndex + 1) % featureButtons.length);
    }
    scheduleFeatureRotation();
  }, featureInterval);
}

featureButtons.forEach((button, index) => {
  button.addEventListener("click", () => {
    showFeature(index, true);
    scheduleFeatureRotation();
  });
});

observeScrollMotion([featureGrid], ([entry]) => {
  featuresInView = entry.intersectionRatio >= .15;
  scheduleFeatureRotation();
}, { threshold: .15 });

reducedMotion.addEventListener("change", scheduleFeatureRotation);
document.addEventListener("visibilitychange", scheduleFeatureRotation);

function setupAutoplay(region, advance, interval, interactionRegion = region, initialDelay = interval) {
  let visible = false;
  let hasAdvanced = false;
  let timer;

  function schedule() {
    window.clearTimeout(timer);
    if (!visible || reducedMotion.matches || document.hidden) return;
    timer = window.setTimeout(() => {
      const interacting = interactionRegion.matches(":hover, :focus-within");
      if (!interacting && !document.querySelector("dialog[open]")) {
        advance();
        hasAdvanced = true;
      }
      schedule();
    }, hasAdvanced ? interval : initialDelay);
  }

  observeScrollMotion([region], ([entry]) => {
    visible = entry.intersectionRatio >= .2;
    schedule();
  }, { threshold: .2 });
  reducedMotion.addEventListener("change", schedule);
  document.addEventListener("visibilitychange", schedule);
}

const hero = document.querySelector(".hero");
const heroStats = hero.querySelector(".hero-stats");
const heroCards = [...heroStats.querySelectorAll(".hero-stat")];
const heroFaceFields = face => [face.querySelector(".hero-stat-value"), face.querySelector("strong"), face.querySelector("small")];
const heroCardSets = [
  heroCards.map(card => [...heroFaceFields(card).map(field => field.textContent), card.querySelector("use").getAttribute("href")]),
  [
    ["90%", "Lorem ipsum dolor sit amet", "Lorem ipsum dolor sit amet, consectetur", "assets/icons/ui.svg#icon-doc"],
    ["95%", "Lorem ipsum dolor sit amet", "Lorem ipsum dolor sit amet, consectetur", "assets/icons/ui.svg#icon-folder"],
    ["98%", "Lorem ipsum dolor sit amet", "Lorem ipsum dolor sit amet, consectetur", "assets/icons/ui.svg#icon-scan"],
    ["99%", "Lorem ipsum dolor sit amet", "Lorem ipsum dolor sit amet, consectetur", "assets/icons/ui.svg#icon-checklist"]
  ]
];
// A diagonal pair changes at a time so two cards remain readable throughout.
const heroPairs = [[0, 3], [1, 2]];
const heroSwapDuration = 1400;
const heroPairInterval = 2500;
const heroFirstSwapDelay = 350;
let heroPair = 0;
let heroSet = 1;
let heroSwapInProgress = false;
let activeHeroFades = [];

observeScrollMotion([hero], ([entry]) => {
  const visible = entry.intersectionRatio >= .2;
  hero.classList.toggle("is-in-view", visible);
  activeHeroFades.forEach(animation => visible ? animation.play() : animation.pause());
}, { threshold: .2 });

const demoButtons = document.querySelectorAll(".hero-demo, .intro-demo, #demo .button-green");
observeScrollMotion(demoButtons, entries => {
  entries.forEach(({ target, intersectionRatio }) => {
    target.classList.toggle("is-in-view", intersectionRatio >= .5);
  });
}, { threshold: .5 });

function animateHeroSwap(outgoing, incoming, side) {
  const resting = { opacity: 1, transform: "translate3d(0, 0, 0) scale(1)" };
  const offstage = {
    opacity: 0,
    transform: "translate3d(calc(" + side + " * clamp(32px, 4.5vw, 64px)), 28px, 0) scale(.82)"
  };
  const timing = { duration: heroSwapDuration, fill: "both" };
  // Keep a short gap between the exit and entrance so each change is visible.
  return [
    outgoing.animate([
      { ...resting, offset: 0, easing: "cubic-bezier(.42, 0, .75, .4)" },
      { ...offstage, offset: .37 },
      { ...offstage, offset: 1 }
    ], timing),
    incoming.animate([
      { ...offstage, offset: 0 },
      { ...offstage, offset: .51, easing: "cubic-bezier(.18, .8, .3, 1)" },
      { ...resting, transform: "translate3d(0, 0, 0) scale(1.025)", offset: .9, easing: "ease-out" },
      { ...resting, offset: 1 }
    ], timing)
  ];
}

async function swapHeroPair() {
  if (heroSwapInProgress) return;
  heroSwapInProgress = true;
  const pair = heroPairs[heroPair].map(index => {
    const card = heroCards[index];
    const outgoing = card.firstElementChild;
    const incoming = outgoing.cloneNode(true);
    const values = heroCardSets[heroSet][index];
    heroFaceFields(incoming).forEach((field, position) => { field.textContent = values[position]; });
    incoming.querySelector("use").setAttribute("href", values[3]);
    incoming.setAttribute("aria-hidden", "true");
    card.append(incoming);
    return { outgoing, incoming, side: index < 2 ? -1 : 1 };
  });
  const fades = pair.flatMap(({ outgoing, incoming, side }) => animateHeroSwap(outgoing, incoming, side));
  activeHeroFades = fades;
  if (!hero.classList.contains("is-in-view")) fades.forEach(animation => animation.pause());
  let completed = false;
  try {
    await Promise.all(fades.map(animation => animation.finished));
    if (reducedMotion.matches) return;
    completed = true;
    heroPair = (heroPair + 1) % heroPairs.length;
    if (heroPair === 0) heroSet = (heroSet + 1) % heroCardSets.length;
  } finally {
    pair.forEach(({ outgoing, incoming }) => {
      if (completed) {
        outgoing.remove();
        incoming.removeAttribute("aria-hidden");
      } else {
        incoming.remove();
      }
    });
    fades.forEach(animation => animation.cancel());
    activeHeroFades = [];
    heroSwapInProgress = false;
  }
}

setupAutoplay(hero, swapHeroPair, heroPairInterval, heroStats, heroFirstSwapDelay);

function setupSlideCarousel(carousel, track, slides, itemLabel, interval, { pauseOnCardHover = true, initialDelay = interval, transition } = {}) {
  const controls = carousel.querySelector("[data-preview-controls]");
  if (!slides.length) return;

  let current = Math.max(0, slides.findIndex(slide => !slide.hidden));
  controls.setAttribute("role", "group");
  controls.setAttribute("aria-label", carousel.getAttribute("aria-label") + " pagination");
  const buttons = slides.map((_, index) => {
    const button = document.createElement("button");
    button.type = "button";
    button.setAttribute("aria-controls", track.id);
    button.setAttribute("aria-label", itemLabel + " " + (index + 1) + " of " + slides.length);
    button.addEventListener("click", () => showSlide(index));
    return button;
  });

  function showSlide(index) {
    const previous = slides[current];
    const changed = current !== index;
    current = index;
    slides.forEach((slide, position) => {
      const selected = position === index;
      slide.hidden = !selected;
      slide.setAttribute("aria-hidden", String(!selected));
      buttons[position].setAttribute("aria-pressed", String(selected));
    });
    if (changed && !reducedMotion.matches) {
      const next = slides[index];
      if (transition) transition(track, previous, next);
      else next.animate([{ opacity: .45 }, { opacity: 1 }], { duration: 280, easing: "ease-out" });
    }
  }

  controls.addEventListener("keydown", event => {
    const direction = { ArrowLeft: -1, ArrowRight: 1 }[event.key];
    if (!direction || !buttons.includes(event.target)) return;
    event.preventDefault();
    const next = (current + direction + slides.length) % slides.length;
    showSlide(next);
    buttons[next].focus();
  });
  controls.replaceChildren(...buttons);
  controls.hidden = false;
  showSlide(current);
  if (slides.length > 1) {
    const interactionRegion = pauseOnCardHover ? carousel : controls;
    setupAutoplay(carousel, () => showSlide((current + 1) % slides.length), interval, interactionRegion, initialDelay);
  }
}

document.querySelectorAll("[data-preview-carousel]").forEach(carousel => {
  const media = carousel.querySelector(".resource-media");
  const slides = [...media.querySelectorAll(":scope > :is(img, [data-preview-slide])")];
  carousel.setAttribute("aria-roledescription", "carousel");
  carousel.setAttribute("aria-label", carousel.querySelector("h3").textContent);
  setupSlideCarousel(carousel, media, slides, "Image", 3000, { pauseOnCardHover: false });
});

function animateReviewChange(track, previous, next) {
  track.getAnimations({ subtree: true }).forEach(animation => animation.cancel());
  const fadeOutTime = 180;
  previous.animate([
    { visibility: "visible", opacity: 1 },
    { visibility: "visible", opacity: 0 }
  ], { duration: fadeOutTime, easing: "ease-in" });

  [...next.children].forEach((card, index) => {
    card.animate([
      { opacity: 0, transform: "translateY(8px)" },
      { opacity: 1, transform: "translateY(0)" }
    ], { delay: fadeOutTime + index * 100, duration: 320, easing: "ease-out", fill: "backwards" });
  });
}

const testimonialPages = document.querySelector("#testimonial-pages");
setupSlideCarousel(testimonialPages.parentElement, testimonialPages, [...testimonialPages.children], "Review page", 3000, {
  pauseOnCardHover: false,
  initialDelay: 1000,
  transition: animateReviewChange
});

const logoViewport = document.querySelector("#stack-carousel");
const logoTrack = logoViewport.querySelector(".stack-list");
const logos = [...logoTrack.children];
const repeatedLogos = logos.concat(logos).map(logo => {
  const copy = logo.cloneNode(true);
  copy.setAttribute("aria-hidden", "true");
  return copy;
});
logoTrack.append(...repeatedLogos);

const logoSpeed = 48;
const logoHover = matchMedia("(any-hover: hover)");
let logoCycleStart = 0;
let logoCycleWidth = 0;
let logoPosition = 0;
let logosInView = false;
let logoFrame;
let lastLogoFrame;
let logoTouchActive = false;
let logoTouchEnded = -Infinity;

function measureLogoCycle() {
  const first = logos[0].getBoundingClientRect().left;
  logoCycleStart = first - logoViewport.getBoundingClientRect().left + logoViewport.scrollLeft;
  logoCycleWidth = repeatedLogos[0].getBoundingClientRect().left - first;
  logoPosition = logoViewport.scrollLeft;
}

measureLogoCycle();
if (matchMedia("(min-width: 1440px)").matches) {
  const gap = logos[1].getBoundingClientRect().left - logos[0].getBoundingClientRect().right;
  logoViewport.scrollLeft = Math.max(0, (logoCycleWidth - gap - logoViewport.clientWidth) / 2);
  logoPosition = logoViewport.scrollLeft;
}
new ResizeObserver(measureLogoCycle).observe(logoTrack);

function glideLogos(now) {
  const elapsed = lastLogoFrame === undefined ? 0 : Math.min(now - lastLogoFrame, 32);
  lastLogoFrame = now;
  const reading = logoViewport.matches(":focus-within") || (logoHover.matches && logoViewport.matches(":hover"));
  const touching = logoTouchActive || now - logoTouchEnded < 650;
  if (reading || touching || document.querySelector("dialog[open]")) {
    logoPosition = logoViewport.scrollLeft;
  } else if (logoCycleWidth > 0) {
    if (Math.abs(logoPosition - logoViewport.scrollLeft) > 1) logoPosition = logoViewport.scrollLeft;
    logoPosition += logoSpeed * elapsed / 1000;
    if (logoPosition >= logoCycleStart + logoCycleWidth) {
      logoPosition = logoCycleStart + (logoPosition - logoCycleStart) % logoCycleWidth;
    }
    logoViewport.scrollLeft = logoPosition;
  }
  logoFrame = requestAnimationFrame(glideLogos);
}

function syncLogoMotion() {
  cancelAnimationFrame(logoFrame);
  lastLogoFrame = undefined;
  if (logosInView && !reducedMotion.matches && !document.hidden) logoFrame = requestAnimationFrame(glideLogos);
}

logoViewport.addEventListener("touchstart", () => { logoTouchActive = true; }, { passive: true });
function endLogoTouch(event) {
  logoTouchActive = event.touches.length > 0;
  logoTouchEnded = performance.now();
}
logoViewport.addEventListener("touchend", endLogoTouch, { passive: true });
logoViewport.addEventListener("touchcancel", endLogoTouch, { passive: true });
observeScrollMotion([logoViewport], ([entry]) => {
  logosInView = entry.intersectionRatio >= .2;
  syncLogoMotion();
}, { threshold: .2 });
reducedMotion.addEventListener("change", syncLogoMotion);
document.addEventListener("visibilitychange", syncLogoMotion);

const dialog = document.querySelector("#site-dialog");
const dialogTitle = document.querySelector("#dialog-title");
const dialogContent = document.querySelector("#dialog-content");
const dialogClose = document.querySelector(".dialog-close");

const info = {
  pricing: ["Pricing", "Contact Tax Velocity to discuss pricing based on your firm’s return volume, software, and workflow needs.", "Request pricing", "mailto:sales@taxvelocity.ai?subject=Tax%20Velocity%20pricing"],
  security: ["Security & Data Protection", "Contact Tax Velocity for security documentation and answers to questions about data handling.", "Request security information", "mailto:support@taxvelocity.ai?subject=Tax%20Velocity%20security"],
  privacy: ["Privacy Notice", "For the current privacy notice or questions about how Tax Velocity uses your information, contact the support team.", "Request the Privacy Notice", "mailto:support@taxvelocity.ai?subject=Tax%20Velocity%20privacy"],
  terms: ["Terms & Conditions", "Contact the Tax Velocity support team for the current terms and conditions.", "Request the terms", "mailto:support@taxvelocity.ai?subject=Tax%20Velocity%20terms"]
};

function showDialog(title, ...content) {
  dialogTitle.textContent = title;
  dialogContent.replaceChildren(...content);
  dialog.showModal();
  dialogClose.focus();
}

function openFaq() {
  const entries = Object.values(questions).map(entry => {
    const details = document.createElement("details");
    const summary = document.createElement("summary");
    const text = document.createElement("p");
    summary.textContent = entry.title;
    text.textContent = entry.answer;
    details.append(summary, text);
    return details;
  });
  showDialog("Frequently Asked Questions", ...entries);
}

document.addEventListener("click", event => {
  const control = event.target.closest("[data-dialog], [data-image]");
  if (control) {
    if (control.tagName === "A" && (event.ctrlKey || event.metaKey || event.shiftKey || event.altKey)) return;
    event.preventDefault();
    const key = control.dataset.dialog;
    if (control.dataset.image) {
      const preview = document.getElementById(control.dataset.media).cloneNode(true);
      preview.removeAttribute("id");
      const slide = preview.querySelector(":scope > :is(img, [data-preview-slide]):not([hidden])");
      if (slide) {
        if (slide.tagName === "IMG") slide.loading = "eager";
        preview.replaceChildren(slide);
      }
      showDialog(control.dataset.image, preview);
    } else if (key === "faq") {
      openFaq();
    } else {
      const [title, description, label, href] = info[key];
      const text = document.createElement("p");
      const link = makeLink(label, href);
      text.textContent = description;
      link.className = "button";
      showDialog(title, text, link);
    }
  }
  const header = event.target.closest(".site-header");
  if (!header || event.target.closest(".navigation a")) setMenu(false);
});

dialogClose.addEventListener("click", () => dialog.close());
dialog.addEventListener("click", event => {
  if (event.target === dialog) dialog.close();
});
document.addEventListener("keydown", event => {
  if (event.key !== "Escape" || dialog.open || event.defaultPrevented) return;
  const openDropdown = dropdowns.find(dropdown => dropdown.open);
  if (openDropdown) {
    openDropdown.open = false;
    openDropdown.querySelector("summary").focus();
  } else if (navigation.classList.contains("is-open")) {
    setMenu(false);
    menuToggle.focus();
  }
});

