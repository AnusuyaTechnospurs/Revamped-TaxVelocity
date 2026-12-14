import type { HeroStat } from "@/data/site";
import type { Capability } from "@/data/reference-content";

interface CarouselOptions {
  pauseOnCardHover?: boolean;
  initialDelay?: number;
  transition?: (track: HTMLElement, previous: HTMLElement, next: HTMLElement, direction: number) => void;
}

function element<T extends Element = HTMLElement>(selector: string, scope: ParentNode = document): T {
  const result = scope.querySelector<T>(selector);
  if (!result) throw new Error(`Missing home interaction element: ${selector}`);
  return result;
}

export function mountHomeMotion(features: readonly Capability[], heroCardSets: readonly (readonly HeroStat[])[]) {
  const root = document.documentElement;
  const controller = new AbortController();
  const { signal } = controller;
  const reducedMotion = matchMedia("(prefers-reduced-motion: reduce)");

  const pendingMotionObservers: (() => void)[] = [];
  const observers: { disconnect(): void }[] = [];
  const restore: (() => void)[] = [];
  const timers = new Set<number>();
  const frames = new Set<number>();

  function setTimer(callback: () => void, delay: number) {
    const id = window.setTimeout(() => {
      timers.delete(id);
      callback();
    }, delay);
    timers.add(id);
    return id;
  }

  function clearTimer(id?: number) {
    if (id === undefined) return;
    window.clearTimeout(id);
    timers.delete(id);
  }

  function requestFrame(callback: FrameRequestCallback) {
    const id = window.requestAnimationFrame(now => {
      frames.delete(id);
      callback(now);
    });
    frames.add(id);
    return id;
  }

  function cancelFrame(id?: number) {
    if (id === undefined) return;
    window.cancelAnimationFrame(id);
    frames.delete(id);
  }
  let scrollMotionStarted = false;

  function observeScrollMotion(targets: Iterable<Element>, callback: IntersectionObserverCallback, options: IntersectionObserverInit) {
    const observer = new IntersectionObserver(callback, options);
    observers.push(observer);
    const observe = () => {
      for (const target of targets) observer.observe(target);
    };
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

  window.addEventListener("scroll", startScrollMotion, { passive: true, signal });
  startScrollMotion();

  function prepareMetricCounter(term: HTMLElement) {
    const final = term.textContent ?? "";
    const [, number, suffix] = final.match(/^(\d+(?:\.\d+)?)(.*)$/) ?? ["", "0", ""];
    const visual = document.createElement("span");
    visual.setAttribute("aria-hidden", "true");
    visual.textContent = final;
    const label = document.createElement("span");
    label.className = "sr-only";
    label.textContent = final;
    const original = [...term.childNodes];
    term.replaceChildren(visual, label);
    restore.push(() => term.replaceChildren(...original));
    return { final, visual, suffix, value: Number(number), decimals: number.split(".")[1]?.length ?? 0, inView: false, frame: undefined as number | undefined };
  }

  const metricCounters = new Map<Element, ReturnType<typeof prepareMetricCounter>>([...document.querySelectorAll<HTMLElement>(".metrics-grid dt")].filter(term => /^\d/.test(term.textContent ?? "")).map(term => [term, prepareMetricCounter(term)]));

  function animateMetricCounter(counter: ReturnType<typeof prepareMetricCounter>) {
    const { final, visual, suffix, value, decimals } = counter;
    const started = performance.now();
    function count(now: number) {
      const progress = reducedMotion.matches ? 1 : Math.min(1, (now - started) / 1350);
      const eased = 1 - (1 - progress) ** 3;
      visual.textContent = progress === 1 ? final : (value * eased).toFixed(decimals) + suffix;
      if (progress < 1) counter.frame = requestFrame(count);
    }
    count(started);
  }

  observeScrollMotion([...metricCounters.keys()], entries => {
    entries.forEach(({ target, intersectionRatio }) => {
      const counter = metricCounters.get(target);
      if (!counter) return;
      if (intersectionRatio >= .9 && !counter.inView) {
        counter.inView = true;
        if (!reducedMotion.matches) animateMetricCounter(counter);
      } else if (intersectionRatio < .03) {
        counter.inView = false;
        cancelFrame(counter.frame);
        counter.visual.textContent = counter.final;
      }
    });
  }, { threshold: [.03, .9] });

  const comparison = document.querySelector(".comparison");
  if (comparison) observeScrollMotion([comparison], ([entry]) => {
    if (entry.intersectionRatio >= .35) comparison.classList.add("is-in-view");
    else if (entry.intersectionRatio < .03) comparison.classList.remove("is-in-view");
  }, { threshold: [.03, .35] });

  const pilotChecklistItems = [...document.querySelectorAll<HTMLElement>("#pilot .check-list li")];
  observeScrollMotion(pilotChecklistItems, entries => {
    let delay = 320;
    entries.forEach(({ target, intersectionRatio }) => {
      if (intersectionRatio < .05) {
        target.classList.remove("is-revealing");
      } else if (intersectionRatio >= .95 && !target.classList.contains("is-revealing")) {
        if (target instanceof HTMLElement) target.style.setProperty("--checklist-delay", `${delay}ms`);
        target.classList.add("is-revealing");
        delay += 250;
      }
    });
  }, { threshold: [.05, .95] });

  document.querySelectorAll("[data-card-reveal]").forEach(grid => {
    const cards = grid.querySelectorAll(".reference-card");
    observeScrollMotion(cards, entries => {
      let delay = 0;
      for (const { target, intersectionRatio } of entries) {
        if (!(target instanceof HTMLElement)) continue;
        if (intersectionRatio < .05) {
          target.classList.remove("is-revealing");
        } else if (intersectionRatio >= .65 && !target.classList.contains("is-revealing")) {
          target.style.setProperty("--card-reveal-delay", `${delay}ms`);
          target.classList.add("is-revealing");
          delay += 180;
        }
      }
    }, { threshold: [.05, .65] });
    grid.classList.add("has-card-reveal");
    restore.push(() => grid.classList.remove("has-card-reveal"));
  });

  const returnPreview = document.querySelector(".return-preview");
  if (returnPreview) observeScrollMotion([returnPreview], ([entry]) => {
    if (entry.intersectionRatio >= .55) returnPreview.classList.add("is-revealing");
    else if (entry.intersectionRatio < .05) returnPreview.classList.remove("is-revealing");
  }, { threshold: [.05, .55] });

  const processCards = document.querySelector(".process-cards");
  if (processCards) observeScrollMotion([processCards], ([entry]) => {
    processCards.classList.toggle("is-running", entry.intersectionRatio >= .23);
  }, { threshold: .23 });

  if (features.length && document.querySelector(".features-grid")) {
    const featureButtons = [...document.querySelectorAll<HTMLElement>("[data-feature]")];
    const featureTitle = element("#feature-title");
    const featureSubtitle = element("#feature-subtitle");
    const featureScreenshots = document.querySelectorAll<HTMLElement>("[data-feature-screenshot]");
    const featurePanel = element("#feature-detail");
    const featureGrid = element(".features-grid");
    const featurePreview = element(".feature-preview", featureGrid);
    const pageButtons = [...featureGrid.querySelectorAll<HTMLButtonElement>("[data-feature-start]")];
    const pages = pageButtons.map(button => ({
      button,
      group: document.getElementById(button.getAttribute("aria-controls") ?? ""),
      start: Number(button.dataset.featureStart)
    }));
    let featureIndex = 0;
    let featuresInView = false;
    let previewHovered = false;
    let featureTimer: number | undefined;
    let playbackEndsAt: number | undefined;

    function showFeature(index: number, manual = false) {
      if (index !== featureIndex) playbackEndsAt = undefined;
      featureIndex = index;
      const button = featureButtons[index];
      const key = button.dataset.feature;
      const feature = features[index];
      if (!feature || feature.key !== key) return;
      featurePanel.setAttribute("aria-live", manual ? "polite" : "off");
      const focusedCard = featureButtons.find(item => item.matches(":focus-visible"));
      featureButtons.forEach(item => item.setAttribute("aria-pressed", String(item === button)));
      pages.forEach((page, position) => {
        const current = index >= page.start && index < (pages[position + 1]?.start ?? featureButtons.length);
        page.button.setAttribute("aria-pressed", String(current));
        if (page.group) page.group.hidden = !current;
      });
      if (focusedCard?.closest("[hidden]")) {
        pages.find(page => page.button.getAttribute("aria-pressed") === "true")?.button.focus({ preventScroll: true });
      }
      featureTitle.textContent = feature.title;
      featureSubtitle.textContent = feature.subtitle;
    }

    function updateFeaturePreview() {
      const key = features[featureIndex].key;
      const shouldPlay = featuresInView && !reducedMotion.matches && !document.hidden;
      let activeImage: HTMLImageElement | null = null;
      for (const preview of featureScreenshots) {
        const selected = preview.dataset.featureScreenshot === key;
        preview.hidden = !selected;
        const source = preview.querySelector<HTMLSourceElement>("[data-animation-src]");
        if (!source) continue;
        const desired = selected && shouldPlay ? source.dataset.animationSrc : undefined;
        if (desired) {
          if (source.srcset !== desired) source.srcset = desired;
          activeImage = preview.querySelector("img");
        } else {
          source.removeAttribute("srcset");
        }
      }
      return activeImage;
    }

    function advanceFeature() {
      if (document.querySelector("dialog[open]")) {
        featureTimer = setTimer(advanceFeature, 250);
        return;
      }
      showFeature((featureIndex + 1) % featureButtons.length);
      scheduleFeatureRotation();
    }

    function scheduleFeatureRotation() {
      clearTimer(featureTimer);
      const image = updateFeaturePreview();
      if (!image) {
        playbackEndsAt = undefined;
        return;
      }

      const feature = features[featureIndex];
      const gifUrl = new URL(feature.image, document.baseURI).href;
      // Once the GIF has loaded, allow enough time for all of its frames.
      if (image.complete && image.currentSrc === gifUrl) {
        playbackEndsAt ??= performance.now() + feature.durationMs;
      }
      if (previewHovered || playbackEndsAt === undefined) return;
      featureTimer = setTimer(advanceFeature, Math.max(0, playbackEndsAt - performance.now()));
    }

    featurePreview.addEventListener("load", scheduleFeatureRotation, { capture: true, signal });
    featurePreview.addEventListener("error", scheduleFeatureRotation, { capture: true, signal });

    featureButtons.forEach((button, index) => {
      button.addEventListener("click", () => {
        showFeature(index, true);
        scheduleFeatureRotation();
      }, { signal });
    });

    pages.forEach(({ button, start }) => {
      button.addEventListener("click", () => {
        showFeature(start, true);
        scheduleFeatureRotation();
      }, { signal });
    });

    featureGrid.addEventListener("pointerdown", scheduleFeatureRotation, { signal, passive: true });
    featureGrid.addEventListener("keydown", scheduleFeatureRotation, { signal });
    featureGrid.addEventListener("wheel", scheduleFeatureRotation, { signal, passive: true });

    featurePreview.addEventListener("pointerenter", event => {
      if (event.pointerType !== "mouse") return;
      previewHovered = true;
      scheduleFeatureRotation();
    }, { signal });
    featurePreview.addEventListener("pointerleave", () => {
      previewHovered = false;
      scheduleFeatureRotation();
    }, { signal });

    observeScrollMotion([featurePreview], ([entry]) => {
      featuresInView = entry.intersectionRatio >= .25;
      scheduleFeatureRotation();
    }, { threshold: .25 });

    reducedMotion.addEventListener("change", scheduleFeatureRotation, { signal });
    document.addEventListener("visibilitychange", scheduleFeatureRotation, { signal });
  }

  function setupAutoplay(region: HTMLElement, advance: () => void, interval: number, interactionRegion = region, initialDelay = interval) {
    let visible = false;
    let hasAdvanced = false;
    let timer: number | undefined;

    function schedule() {
      clearTimer(timer);
      if (!visible || reducedMotion.matches || document.hidden) return;
      timer = setTimer(() => {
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
    reducedMotion.addEventListener("change", schedule, { signal });
    document.addEventListener("visibilitychange", schedule, { signal });
  }

  const demoButtons = document.querySelectorAll<HTMLElement>(".hero-demo, .intro-demo, #demo .button-green");
  observeScrollMotion(demoButtons, entries => {
    entries.forEach(({ target, intersectionRatio }) => {
      target.classList.toggle("is-in-view", intersectionRatio >= .5);
    });
  }, { threshold: .5 });

  let activeHeroFades: Animation[] = [];
  if (heroCardSets.length && document.querySelector(".hero-stats")) {
    const hero = element(".hero");
    const heroStats = element(".hero-stats", hero);
    const heroCards = [...heroStats.querySelectorAll<HTMLElement>(".hero-stat")];
    const heroFaces = heroCards.map(card => element(".hero-stat-face", card));
    restore.push(() => heroCards.forEach((card, index) => card.replaceChildren(heroFaces[index])));
    // A diagonal pair changes at a time so two cards remain readable throughout.
    const heroPairs = [[0, 3], [1, 2]];
    const heroSwapDuration = 1400;
    const heroPairInterval = 2500;
    const heroFirstSwapDelay = 350;
    let heroPair = 0;
    let heroSet = 1;
    let heroSwapInProgress = false;

    observeScrollMotion([hero], ([entry]) => {
      const visible = entry.intersectionRatio >= .2;
      hero.classList.toggle("is-in-view", visible);
      activeHeroFades.forEach(animation => visible ? animation.play() : animation.pause());
    }, { threshold: .2 });


    function animateHeroSwap(outgoing: HTMLElement, incoming: HTMLElement, side: number) {
      const resting = { opacity: 1, transform: "translate3d(0, 0, 0) scale(1)" };
      const offstage = {
        opacity: 0,
        transform: "translate3d(calc(" + side + " * clamp(32px, 4.5vw, 64px)), 28px, 0) scale(.82)"
      };
      const timing: KeyframeAnimationOptions = { duration: heroSwapDuration, fill: "both" };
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
        const outgoing = element(".hero-stat-face", card);
        const incoming = outgoing.cloneNode(true) as HTMLElement;
        const stat = heroCardSets[heroSet][index];
        element(".hero-stat-value", incoming).textContent = stat.value;
        element("strong", incoming).textContent = stat.title;
        element("small", incoming).textContent = stat.description;
        element<SVGUseElement>("use", incoming).setAttribute("href", stat.icon);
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
        if (reducedMotion.matches || signal.aborted) return;
        completed = true;
        heroPair = (heroPair + 1) % heroPairs.length;
        if (heroPair === 0) heroSet = (heroSet + 1) % heroCardSets.length;
      } catch (error) {
        // Cancelling an in-flight animation rejects its finished promise.
        if (!(error instanceof DOMException && error.name === "AbortError")) throw error;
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
  }

  function setupSlideCarousel(carousel: HTMLElement, track: HTMLElement, slides: HTMLElement[], itemLabel: string, interval: number, { pauseOnCardHover = true, initialDelay = interval, transition }: CarouselOptions = {}) {
    const controls = element("[data-preview-controls]", carousel);
    if (!slides.length) return;

    let current = Math.max(0, slides.findIndex(slide => !slide.hidden));
    const initial = current;
    restore.push(() => {
      track.getAnimations({ subtree: true }).forEach(animation => animation.cancel());
      controls.replaceChildren();
      controls.hidden = true;
      slides.forEach((slide, index) => {
        slide.hidden = index !== initial;
        slide.removeAttribute("aria-hidden");
      });
    });
    controls.setAttribute("role", "group");
    controls.setAttribute("aria-label", carousel.getAttribute("aria-label") + " pagination");
    const buttons = slides.map((_, index) => {
      const button = document.createElement("button");
      button.type = "button";
      button.setAttribute("aria-controls", track.id);
      button.setAttribute("aria-label", itemLabel + " " + (index + 1) + " of " + slides.length);
      button.addEventListener("click", () => showSlide(index), { signal });
      return button;
    });

    function showSlide(index: number, direction = Math.sign(index - current)) {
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
        if (transition) transition(track, previous, next, direction);
        else next.animate([{ opacity: .45 }, { opacity: 1 }], { duration: 280, easing: "ease-out" });
      }
    }

    controls.addEventListener("keydown", event => {
      const direction = event.key === "ArrowLeft" ? -1 : event.key === "ArrowRight" ? 1 : 0;
      if (!direction || !buttons.some(button => button === event.target)) return;
      event.preventDefault();
      const next = (current + direction + slides.length) % slides.length;
      showSlide(next, direction);
      buttons[next].focus();
    }, { signal });
    controls.replaceChildren(...buttons);
    controls.hidden = false;
    showSlide(current);
    if (slides.length > 1) {
      const interactionRegion = pauseOnCardHover ? carousel : controls;
      setupAutoplay(carousel, () => showSlide((current + 1) % slides.length, 1), interval, interactionRegion, initialDelay);
    }
  }

  document.querySelectorAll<HTMLElement>("[data-preview-carousel]").forEach(carousel => {
    const media = element(".resource-media", carousel);
    const slides = [...media.querySelectorAll<HTMLElement>(":scope > :is(img, [data-preview-slide])")];
    carousel.setAttribute("aria-roledescription", "carousel");
    carousel.setAttribute("aria-label", element("h3", carousel).textContent ?? "");
    setupSlideCarousel(carousel, media, slides, "Image", 3000, { pauseOnCardHover: false });
  });

  function slideReviews(track: HTMLElement, previous: HTMLElement, next: HTMLElement, direction: number) {
    track.getAnimations({ subtree: true }).forEach(animation => animation.cancel());
    const timing = { duration: 660, easing: "cubic-bezier(.4, 0, .2, 1)" };
    previous.animate([
      { visibility: "visible", transform: "translateX(0)" },
      { visibility: "visible", transform: `translateX(${-direction * 100}%)` }
    ], timing);
    next.animate([
      { transform: `translateX(${direction * 100}%)` },
      { transform: "translateX(0)" }
    ], timing);
  }

  const testimonialPages = element("#testimonial-pages");
  setupSlideCarousel(element(".testimonials-carousel"), testimonialPages, [...testimonialPages.querySelectorAll<HTMLElement>("[data-testimonial-page]")], "Review page", 3000, {
    pauseOnCardHover: false,
    initialDelay: 1000,
    transition: slideReviews
  });

  if (document.querySelector("#stack-carousel")) {
    const logoViewport = element("#stack-carousel");
    const logoTrack = element(".stack-list", logoViewport);
    const logos = [...logoTrack.children];
    const repeatedLogos = logos.concat(logos).map(logo => {
      const copy = logo.cloneNode(true) as HTMLElement;
      copy.setAttribute("aria-hidden", "true");
      return copy;
    });
    logoTrack.append(...repeatedLogos);
    restore.push(() => repeatedLogos.forEach(logo => logo.remove()));

    const logoSpeed = 48;
    const logoHover = matchMedia("(any-hover: hover)");
    let logoCycleStart = 0;
    let logoCycleWidth = 0;
    let logoPosition = 0;
    let logosInView = false;
    let logoFrame: number | undefined;
    let lastLogoFrame: number | undefined;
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
    const logoResizeObserver = new ResizeObserver(measureLogoCycle);
    logoResizeObserver.observe(logoTrack);
    observers.push(logoResizeObserver);

    function glideLogos(now: number) {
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
      logoFrame = requestFrame(glideLogos);
    }

    function syncLogoMotion() {
      cancelFrame(logoFrame);
      lastLogoFrame = undefined;
      if (logosInView && !reducedMotion.matches && !document.hidden) logoFrame = requestFrame(glideLogos);
    }

    logoViewport.addEventListener("touchstart", () => { logoTouchActive = true; }, { passive: true, signal });
    function endLogoTouch(event: TouchEvent) {
      logoTouchActive = event.touches.length > 0;
      logoTouchEnded = performance.now();
    }
    logoViewport.addEventListener("touchend", endLogoTouch, { passive: true, signal });
    logoViewport.addEventListener("touchcancel", endLogoTouch, { passive: true, signal });
    observeScrollMotion([logoViewport], ([entry]) => {
      logosInView = entry.intersectionRatio >= .2;
      syncLogoMotion();
    }, { threshold: .2 });
    reducedMotion.addEventListener("change", syncLogoMotion, { signal });
    document.addEventListener("visibilitychange", syncLogoMotion, { signal });
  }

  const dialog = element<HTMLDialogElement>("#site-dialog");
  const dialogTitle = element("#dialog-title");
  const dialogContent = element("#dialog-content");
  const dialogClose = element(".dialog-close", dialog);
  const walkthrough = element<HTMLDialogElement>("#walkthrough-dialog");

  function showDialog(title: string, ...content: Node[]) {
    dialogTitle.textContent = title;
    dialogContent.replaceChildren(...content);
    dialog.showModal();
    dialogClose.focus();
  }

  document.addEventListener("click", event => {
    if (!(event.target instanceof Element)) return;
    if (event.target.closest("[data-watch-demo]")) {
      walkthrough.showModal();
      return;
    }
    const control = event.target.closest<HTMLElement>("[data-image]");
    const source = control?.dataset.media && document.getElementById(control.dataset.media);
    if (source && control.dataset.image) {
      const preview = source.cloneNode(true) as HTMLElement;
      preview.removeAttribute("id");
      const slide = preview.querySelector(":scope > :is(img, [data-preview-slide]):not([hidden])");
      if (slide) {
        if (slide instanceof HTMLImageElement) slide.loading = "eager";
        preview.replaceChildren(slide);
      }
      showDialog(control.dataset.image, preview);
    }
  }, { signal });

  dialogClose.addEventListener("click", () => dialog.close(), { signal });
  dialog.addEventListener("click", event => {
    if (event.target === dialog) dialog.close();
  }, { signal });

  return () => {
    controller.abort();
    observers.forEach(observer => observer.disconnect());
    timers.forEach(id => window.clearTimeout(id));
    frames.forEach(id => window.cancelAnimationFrame(id));
    activeHeroFades.forEach(animation => animation.cancel());
    if (dialog.open) dialog.close();
    if (walkthrough.open) walkthrough.close();
    restore.forEach(reset => reset());
    root.classList.remove("has-scroll-motion");
  };
}
