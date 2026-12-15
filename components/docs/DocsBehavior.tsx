"use client";

import { useEffect } from "react";
import { bindLandingAnalytics } from "@/lib/analytics-client";
import { bindCampaignLinks } from "@/lib/campaign-links";

const STORE = "profaily-docs-lang";

/**
 * The page's few moving parts, wired to the server-drawn markup: the language
 * switch, copy buttons, the sidebar's search and current place, and the menu on
 * small screens.
 */
export function DocsBehavior() {
  useEffect(() => {
    const stopCampaign = bindCampaignLinks();
    const stopAnalytics = bindLandingAnalytics();
    const root = document.querySelector<HTMLElement>(".docs");
    if (!root) return () => {
      stopCampaign();
      stopAnalytics();
    };

    const setLang = (lang: string) => {
      root.dataset.langChosen = lang;
      root.querySelectorAll<HTMLElement>("[data-lang-pick]").forEach((b) => b.setAttribute("aria-pressed", String(b.dataset.langPick === lang)));
    };
    try {
      const saved = localStorage.getItem(STORE);
      if (saved) setLang(saved);
    } catch {
      /* The default stays. */
    }

    const copy = async (button: HTMLElement) => {
      const figure = button.closest("figure");
      const shown = [...(figure?.querySelectorAll("pre") ?? [])].find((p) => p.offsetParent !== null);
      if (!shown) return;
      try {
        await navigator.clipboard.writeText(shown.textContent ?? "");
        button.textContent = "Copied";
      } catch {
        button.textContent = "Select and copy";
      }
      window.setTimeout(() => (button.textContent = "Copy"), 1600);
    };

    const menu = root.querySelector<HTMLButtonElement>("[data-docs-menu]");
    const closeMenu = () => {
      delete root.dataset.menu;
      menu?.setAttribute("aria-expanded", "false");
    };

    const onClick = (event: MouseEvent) => {
      const target = event.target as HTMLElement;
      const pick = target.closest<HTMLElement>("[data-lang-pick]");
      if (pick?.dataset.langPick) {
        // Keep the clicked sample where it is while the others change height.
        const top = pick.getBoundingClientRect().top;
        setLang(pick.dataset.langPick);
        window.scrollBy({ top: pick.getBoundingClientRect().top - top, behavior: "instant" as ScrollBehavior });
        try {
          localStorage.setItem(STORE, pick.dataset.langPick);
        } catch {
          /* Not remembered. */
        }
        return;
      }
      const button = target.closest<HTMLElement>("[data-copy]");
      if (button) return void copy(button);
      if (target.closest("[data-docs-menu]")) {
        const open = root.dataset.menu !== "open";
        if (open) root.dataset.menu = "open";
        else delete root.dataset.menu;
        menu?.setAttribute("aria-expanded", String(open));
        return;
      }
      if (target.closest(".docs-side a")) closeMenu();
    };

    // Two search boxes, one in the top bar and one in the phone menu: they say the same thing.
    const searches = [...root.querySelectorAll<HTMLInputElement>("[data-docs-search]")];
    const empty = root.querySelector<HTMLElement>("[data-docs-empty]");
    const onSearch = (event: Event) => {
      const typed = event.target as HTMLInputElement;
      for (const box of searches) if (box !== typed) box.value = typed.value;
      const words = typed.value.trim().toLowerCase();
      let shown = 0;
      root.querySelectorAll<HTMLElement>(".docs-side li").forEach((item) => {
        const hit = !words || (item.dataset.find ?? "").includes(words);
        item.hidden = !hit;
        if (hit) shown += 1;
      });
      root.querySelectorAll<HTMLElement>(".docs-side [data-group]").forEach((group) => {
        group.hidden = !group.querySelector("li:not([hidden])");
      });
      if (empty) empty.hidden = shown > 0;
    };

    const links = new Map([...root.querySelectorAll<HTMLAnchorElement>(".docs-side a")].map((a) => [a.hash.slice(1), a]));
    const sections = [...links.keys()].map((id) => document.getElementById(id)).filter((el): el is HTMLElement => el !== null);
    let current: HTMLAnchorElement | undefined;
    let frame = 0;
    const mark = () => {
      frame = 0;
      const here = sections.filter((s) => s.getBoundingClientRect().top < 140).pop() ?? sections[0];
      const link = here ? links.get(here.id) : undefined;
      if (link === current) return;
      current?.removeAttribute("aria-current");
      link?.setAttribute("aria-current", "true");
      current = link;
      const side = link?.closest<HTMLElement>(".docs-side");
      if (link && side) {
        const { top, bottom } = link.getBoundingClientRect();
        const box = side.getBoundingClientRect();
        if (top < box.top + 60 || bottom > box.bottom - 20) side.scrollTop += top - box.top - box.height / 3;
      }
    };
    const onScroll = () => {
      frame ||= requestAnimationFrame(mark);
    };
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") closeMenu();
      const typing = (event.target as HTMLElement).closest("input, textarea, select, [contenteditable]");
      if (event.key === "/" && !typing && !event.metaKey && !event.ctrlKey) {
        event.preventDefault();
        (searches.find((box) => box.offsetParent !== null) ?? searches[0])?.focus();
      }
    };

    root.addEventListener("click", onClick);
    for (const box of searches) box.addEventListener("input", onSearch);
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("keydown", onKey);
    mark();
    return () => {
      stopCampaign();
      stopAnalytics();
      root.removeEventListener("click", onClick);
      for (const box of searches) box.removeEventListener("input", onSearch);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("keydown", onKey);
      cancelAnimationFrame(frame);
    };
  }, []);
  return null;
}
