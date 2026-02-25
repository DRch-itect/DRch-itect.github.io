/**
 * transitions.js
 *
 * Page-to-page transition system. Intercepts internal link clicks,
 * plays a CSS exit animation on the current page, then navigates.
 * On the new page, plays a CSS entrance animation.
 *
 * This creates the feeling of peeling a pinned card off the board
 * and opening it — a physical metaphor for the corkboard portfolio.
 *
 * CSS contract (defined in base.css):
 *   .page-exit  → triggers @keyframes page-exit-anim (fade + slight scale down)
 *   .page-enter → triggers @keyframes page-enter-anim (fade + slight translateY up)
 *
 * Usage:
 *   import { initPageTransitions } from './transitions.js';
 *   const cleanup = initPageTransitions();
 *   // Later: cleanup() to remove listeners
 */

/**
 * Initialize the page transition system.
 *
 * @param {Object} [options={}]            Configuration object.
 * @param {string}  [options.linkSelector='a[href]']
 *   CSS selector for anchor tags to intercept.
 *   Only same-origin, same-extension (.html or /) links are intercepted;
 *   external URLs, anchors (#), and mailto/tel links are ignored.
 * @param {number}  [options.exitDuration=350]
 *   Milliseconds to wait for the exit animation before navigating.
 *   Should match the duration in @keyframes page-exit-anim.
 * @param {string}  [options.exitClass='page-exit']
 *   CSS class added to <body> to trigger the exit animation.
 * @param {string}  [options.enterClass='page-enter']
 *   CSS class added to <body> on the new page to trigger the entrance animation.
 * @param {boolean} [options.respectReducedMotion=true]
 *   If true and the user prefers reduced motion, transitions are skipped
 *   and navigation happens immediately.
 *
 * @returns {Function} Cleanup function — call it to remove the click listener.
 */
export function initPageTransitions(options = {}) {
  // ── Implementation outline ──────────────────────────────────────────────────
  //
  // 1. Destructure options with defaults.
  //
  // 2. Check prefers-reduced-motion; if active and respectReducedMotion, skip
  //    transition logic entirely (still return a cleanup no-op).
  //
  // 3. On DOMContentLoaded (or immediately if document is ready):
  //    a. Add enterClass to document.body.
  //    b. After a single rAF (to let the class paint), remove enterClass
  //       so the animation plays in forward direction.
  //
  // 4. Attach click listener to document (event delegation):
  //    handler(e) {
  //      const link = e.target.closest(linkSelector);
  //      if (!link) return;
  //      if (!isInternalLink(link)) return;  // helper: same-origin check
  //      e.preventDefault();
  //      const href = link.href;
  //      document.body.classList.add(exitClass);
  //      setTimeout(() => { window.location.href = href; }, exitDuration);
  //    }
  //
  // 5. Helper isInternalLink(anchor):
  //    Returns true if anchor.hostname === location.hostname
  //    AND the href doesn't start with '#', 'mailto:', 'tel:'.
  //
  // 6. Return () => document.removeEventListener('click', handler).

  return function cleanup() {
    // TODO: document.removeEventListener('click', handler)
  };
}
