/**
 * scroll-animations.js
 *
 * IntersectionObserver-based scroll reveal animations for project pages.
 * Elements marked with [data-scroll] are initially hidden via CSS
 * (opacity: 0, translateY: 22px) and receive the class `.is-visible`
 * once they enter the viewport, triggering a CSS transition.
 *
 * The JS is intentionally thin — all animation timing and easing lives
 * in project.css so designers can tweak without touching JS.
 *
 * Usage:
 *   import { initScrollAnimations } from './scroll-animations.js';
 *   const cleanup = initScrollAnimations();
 *   // Later: cleanup() to disconnect the observer
 */

/**
 * Initialize scroll-triggered reveal animations.
 *
 * @param {Object} [options={}]          Configuration object.
 * @param {string}  [options.selector='[data-scroll]']
 *   CSS selector for elements to observe.
 * @param {number}  [options.threshold=0.14]
 *   Fraction of element that must be visible before revealing (0–1).
 * @param {string}  [options.rootMargin='0px 0px -64px 0px']
 *   IntersectionObserver rootMargin — negative bottom value creates a
 *   "lazy" reveal that fires once the element is comfortably in view.
 * @param {boolean} [options.once=true]
 *   If true, each element is unobserved after its first reveal so the
 *   CSS transition only plays once, not on every scroll-back.
 * @param {string}  [options.visibleClass='is-visible']
 *   CSS class toggled on intersecting elements.
 *
 * @returns {Function} Cleanup function — call it to disconnect the observer.
 */
export function initScrollAnimations(options = {}) {
  // ── Implementation outline ──────────────────────────────────────────────────
  //
  // 1. Destructure options with defaults.
  //
  // 2. document.querySelectorAll(options.selector) → elements.
  //    Early-return if no elements found.
  //
  // 3. Create IntersectionObserver:
  //    callback(entries) {
  //      entries.forEach(entry => {
  //        if (!entry.isIntersecting) return;
  //        entry.target.classList.add(visibleClass);
  //        if (once) observer.unobserve(entry.target);
  //      });
  //    }
  //    options: { threshold, rootMargin }
  //
  // 4. elements.forEach(el => observer.observe(el)).
  //
  // 5. Return () => observer.disconnect().

  return function cleanup() {
    // TODO: observer.disconnect()
  };
}
