/* Motion for the guides, in the style of the slides: things rise and pop
   in one after another, traces draw along edges, a scan line passes over
   photos. Nothing here adds text, and all of it is skipped when the
   reader's system asks for less motion. */
(() => {
  const still = matchMedia('(prefers-reduced-motion: reduce)');
  const M = window.Motion = {};
  M.topic = target => {
    target.querySelectorAll(':scope > ol > li').forEach(li => li.classList.add('led'));
    if (!still.matches) target.animate([{opacity: .78}, {opacity: 1}], {duration: 150});
  };
})();
