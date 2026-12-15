import { campaignParamsFrom, withCampaignParams } from "./links";

/**
 * Copies whitelisted campaign params from this page's URL onto app and OAuth links.
 * Called from the existing client islands so the prerendered tree, including useId,
 * stays as built. Nothing is written to cookies or web storage.
 */
export function bindCampaignLinks(): () => void {
  const apply = (anchor: HTMLAnchorElement) => {
    const next = withCampaignParams(anchor.href, window.location.search);
    if (next !== anchor.href) anchor.href = next;
  };
  const applyAll = () => {
    if (campaignParamsFrom(window.location.search).length === 0) return;
    document.querySelectorAll<HTMLAnchorElement>("a[href]").forEach(apply);
  };
  const onClick = (event: MouseEvent) => {
    if (campaignParamsFrom(window.location.search).length === 0) return;
    const node = event.target;
    const el = node instanceof Element ? node : node instanceof Node ? node.parentElement : null;
    const anchor = el?.closest("a[href]");
    if (anchor instanceof HTMLAnchorElement) apply(anchor);
  };
  applyAll();
  document.addEventListener("click", onClick, true);
  document.addEventListener("auxclick", onClick, true);
  return () => {
    document.removeEventListener("click", onClick, true);
    document.removeEventListener("auxclick", onClick, true);
  };
}
