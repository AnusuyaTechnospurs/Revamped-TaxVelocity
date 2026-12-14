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

    const setMenu = (open: boolean) => {
      navigation.classList.toggle("is-open", open);
      menuToggle.setAttribute("aria-expanded", String(open));
      menuToggle.setAttribute("aria-label", open ? "Close navigation" : "Open navigation");
    };

    menuToggle.addEventListener("click", () => {
      setMenu(menuToggle.getAttribute("aria-expanded") === "false");
    }, { signal });
    matchMedia("(max-width: 850px)").addEventListener("change", () => setMenu(false), { signal });
    document.addEventListener("click", event => {
      const target = event.target;
      if (target instanceof Element && (!target.closest(".site-header") || target.closest(".site-header a"))) setMenu(false);
    }, { signal });
    document.addEventListener("keydown", event => {
      if (event.key !== "Escape" || document.querySelector("dialog[open]") || event.defaultPrevented) return;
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
