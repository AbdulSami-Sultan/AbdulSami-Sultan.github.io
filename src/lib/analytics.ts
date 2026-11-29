import { useEffect, useRef, type RefObject } from "react";

/**
 * Sends portfolio events to the Google Tag Manager data layer. The GTM container
 * (GTM-TP927KRW) forwards them to GA4 through its `CE - Portfolio events` trigger,
 * so a new event name must also be added to that trigger's regex.
 */
type Params = Record<string, string | number | undefined>;

declare global {
  interface Window {
    dataLayer?: Record<string, unknown>[];
  }
}

// GTM keeps every pushed key in its data model until it is overwritten, so each
// push clears the parameters the GA4 tag reads. Otherwise a stale project_id
// would ride along on the next unrelated event.
const PARAMETER_KEYS = [
  "section_id", "project_id", "article_id", "placement_id", "photo_id", "filter_id",
  "action", "method", "slide_index", "direction", "destination_host", "depth_percent",
];

export function track(event: string, params: Params = {}) {
  const cleared = Object.fromEntries(PARAMETER_KEYS.map((key) => [key, undefined]));
  window.dataLayer = window.dataLayer || [];
  window.dataLayer.push({ ...cleared, ...params, event });
}

/** Calls `onView` once, the first time half of the element is on screen. */
export function useTrackView<T extends Element>(onView: () => void): RefObject<T> {
  const ref = useRef<T>(null);
  const callback = useRef(onView);
  callback.current = onView;

  useEffect(() => {
    const target = ref.current;
    if (!target || !("IntersectionObserver" in window)) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting || entry.intersectionRatio < 0.5) return;
        observer.disconnect();
        callback.current();
      },
      { threshold: 0.5 },
    );
    observer.observe(target);
    return () => observer.disconnect();
  }, []);

  return ref;
}

/** Tracks `section_view`, plus the section's own view event when it has one. */
export function useSectionView<T extends Element>(sectionId: string, viewEvent?: string) {
  return useTrackView<T>(() => {
    track("section_view", { section_id: sectionId });
    if (viewEvent) track(viewEvent, { section_id: sectionId });
  });
}

function placementOf(element: Element) {
  const placement = element.closest("section[id], header, footer, [data-placement]");
  if (!placement) return "page";
  return placement.getAttribute("data-placement") || placement.id || placement.tagName.toLowerCase();
}

function trackLink(link: HTMLAnchorElement) {
  const placementId = placementOf(link);
  const projectId = link.closest<HTMLElement>("[data-project-id]")?.dataset.projectId;
  const customEvent = link.dataset.analyticsEvent;

  if (customEvent) {
    const params: Params = { placement_id: placementId };
    if (link.dataset.articleId) params.article_id = link.dataset.articleId;
    track(customEvent, params);
  }

  const samePage = link.origin === window.location.origin && link.pathname === window.location.pathname;
  if (samePage && link.hash.length > 1) {
    track("section_tap", { section_id: link.hash.slice(1), placement_id: placementId });
    return;
  }

  if (link.dataset.photo !== undefined) {
    const photoId = decodeURIComponent(link.pathname.split("/").pop() || "");
    track("photo_view", { section_id: projectId || placementId, photo_id: photoId });
    return;
  }

  if (link.protocol === "mailto:" && !customEvent) {
    track("contact_email_click", { placement_id: placementId });
    return;
  }

  if (link.hostname === "apps.apple.com" && projectId) {
    track("app_store_click", { project_id: projectId });
    return;
  }

  if (!customEvent && link.protocol === "https:" && link.hostname !== window.location.hostname) {
    const params: Params = { destination_host: link.hostname, placement_id: placementId };
    if (projectId) params.project_id = projectId;
    track("portfolio_outbound_click", params);
  }
}

/** One delegated listener for every link on the site. Returns a cleanup function. */
export function installLinkTracking() {
  function onActivate(event: MouseEvent) {
    if (event.defaultPrevented && event.type !== "click") return;
    if (event.type === "auxclick" && event.button !== 1) return;
    const link = (event.target as Element | null)?.closest?.("a[href]");
    if (link instanceof HTMLAnchorElement) trackLink(link);
  }
  document.addEventListener("click", onActivate, { capture: true });
  document.addEventListener("auxclick", onActivate, { capture: true });
  return () => {
    document.removeEventListener("click", onActivate, { capture: true });
    document.removeEventListener("auxclick", onActivate, { capture: true });
  };
}

/** Reports 25/50/75/100 % scroll depth once per page. Returns a cleanup function. */
export function trackScrollDepth() {
  const milestones = [25, 50, 75, 100];
  let next = 0;
  let frame = 0;

  function measure() {
    frame = 0;
    const page = document.scrollingElement || document.documentElement;
    const scrollable = page.scrollHeight - page.clientHeight;
    if (scrollable <= 0 || page.scrollTop <= 0) return;
    while (next < milestones.length && page.scrollTop + 1 >= (scrollable * milestones[next]) / 100) {
      track("portfolio_scroll_depth", { depth_percent: milestones[next] });
      next += 1;
    }
  }
  function schedule() {
    if (!frame && next < milestones.length) frame = requestAnimationFrame(measure);
  }

  window.addEventListener("scroll", schedule, { passive: true });
  return () => {
    window.removeEventListener("scroll", schedule);
    if (frame) cancelAnimationFrame(frame);
  };
}
