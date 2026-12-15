"use client";

import { useEffect } from "react";

export function HeaderInteractions() {
  useEffect(() => {
    const themeToggle = document.querySelector<HTMLButtonElement>(".theme-toggle");
    const navigation = document.getElementById("navigation");
    const menuToggle = document.querySelector<HTMLButtonElement>(".menu-toggle");
    if (!themeToggle || !navigation || !menuToggle) return;

    const controller = new AbortController();
    const { signal } = controller;
    const root = document.documentElement;
    const themePreference = "tax-velocity-theme";

    function applyTheme(theme: "light" | "dark") {
      root.dataset.theme = theme;
      themeToggle!.setAttribute("aria-pressed", String(theme === "dark"));
    }

    try {
      applyTheme(localStorage.getItem(themePreference) === "dark" ? "dark" : "light");
    } catch {
      applyTheme("light");
    }

    themeToggle.addEventListener("click", () => {
      const theme = root.dataset.theme === "dark" ? "light" : "dark";
      applyTheme(theme);
      try {
        localStorage.setItem(themePreference, theme);
      } catch {
        // Theme selection still works for this visit.
      }
    }, { signal });

    const dropdowns = navigation.querySelectorAll<HTMLButtonElement>(".nav-dropdown");
    let activeDropdown: HTMLButtonElement | null = null;
    const mobileLayout = matchMedia("(max-width: 900px)");

    function setDropdown(next: HTMLButtonElement | null) {
      if (activeDropdown === next) return;
      if (activeDropdown) updateDropdown(activeDropdown, false);
      activeDropdown = next;
      if (next) updateDropdown(next, true);
    }

    function updateDropdown(button: HTMLButtonElement, open: boolean) {
      button.setAttribute("aria-expanded", String(open));
      const panelId = button.getAttribute("aria-controls");
      const panel = panelId && document.getElementById(panelId);
      if (panel) panel.hidden = !open;
    }

    dropdowns.forEach(button => {
      button.addEventListener("click", () => {
        setDropdown(activeDropdown === button ? null : button);
      }, { signal });
    });

    const setMenu = (open: boolean) => {
      if (!open) setDropdown(null);
      navigation.classList.toggle("is-open", open);
      menuToggle.setAttribute("aria-expanded", String(open));
      menuToggle.setAttribute("aria-label", open ? "Close navigation" : "Open navigation");
    };

    menuToggle.addEventListener("click", () => {
      setMenu(menuToggle.getAttribute("aria-expanded") === "false");
    }, { signal });
    mobileLayout.addEventListener("change", () => setMenu(false), { signal });
    document.addEventListener("click", event => {
      const target = event.target;
      if (!(target instanceof Element)) return;
      if (!target.closest(".site-header") || target.closest(".site-header a")) setMenu(false);
      else if (!target.closest(".nav-entry")) setDropdown(null);
    }, { signal });
    navigation.addEventListener("focusout", event => {
      if (event.relatedTarget instanceof Node && !navigation.contains(event.relatedTarget)) setDropdown(null);
    }, { signal });
    document.addEventListener("keydown", event => {
      if (event.key !== "Escape" || document.querySelector("dialog[open]") || event.defaultPrevented) return;
      if (activeDropdown) {
        const trigger = activeDropdown;
        setDropdown(null);
        trigger.focus();
        return;
      }
      if (navigation.classList.contains("is-open")) {
        setMenu(false);
        menuToggle.focus();
      }
    }, { signal });

    return () => {
      controller.abort();
      setMenu(false);
    };
  }, []);

  return null;
}
