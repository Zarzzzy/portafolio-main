const clamp = (value: number) => Math.min(1, Math.max(0, value));

interface ScrollGesture {
  x: number;
  y: number;
  fade: number;
}

const gestures: Record<string, ScrollGesture> = {
  heading: { x: 0, y: 18, fade: .15 },
  project: { x: 0, y: 48, fade: .16 },
  notebook: { x: 0, y: 30, fade: .16 },
  note: { x: 46, y: 12, fade: .24 },
  bench: { x: 0, y: 28, fade: .17 },
};
const defaultGesture: ScrollGesture = { x: 0, y: 24, fade: .15 };

export function initializeScrollMotion() {
  const blocks = Array.from(document.querySelectorAll<HTMLElement>('[data-scroll-reveal]'), element => ({
    element,
    gesture: gestures[element.dataset.scrollReveal ?? ''] ?? defaultGesture,
    opacity: 1,
    x: 0,
    y: 0,
  }));
  const motion = matchMedia('(prefers-reduced-motion: no-preference)');
  const header = document.querySelector<HTMLElement>('[data-masthead-surface]') ?? document.querySelector<HTMLElement>('.masthead');
  const content = document.querySelector<HTMLElement>('main');
  let frame = 0;

  function render() {
    frame = 0;
    const viewportTop = Math.max(0, header?.getBoundingClientRect().bottom ?? 0);
    const viewportBottom = window.innerHeight;
    const visibleHeight = Math.max(1, viewportBottom - viewportTop);
    const travelRange = Math.min(220, visibleHeight * .30);
    const travelScale = window.innerWidth < 640 ? .44 : 1;
    const active = document.activeElement;
    const keyboardFocus = active?.matches(':focus-visible') ? active : null;

    // Read every position before applying offsets so each block keeps its original scroll range.
    const measurements = blocks.map(block => block.element.getBoundingClientRect());
    blocks.forEach((block, index) => {
      const rect = measurements[index];
      if (rect.height === 0) return;

      const fromTop = rect.bottom - block.y - viewportTop;
      const fromBottom = viewportBottom - (rect.top - block.y);
      // Use a wider band for travel than opacity so an exit stays readable closer to the edge.
      const fadeRange = Math.min(152, rect.height * .82, visibleHeight * block.gesture.fade);
      const progress = clamp(Math.min(fromTop, fromBottom) / fadeRange);
      const above = clamp(1 - fromTop / travelRange);
      const below = clamp(1 - fromBottom / travelRange);
      const focused = keyboardFocus && block.element.contains(keyboardFocus);
      const opacity = focused ? 1 : Math.round(progress * progress * (3 - 2 * progress) * 100) / 100;
      const x = focused ? 0 : Math.round(Math.max(above, below) * block.gesture.x * travelScale);
      const y = focused ? 0 : Math.round((below - above) * block.gesture.y * travelScale);

      if (opacity !== block.opacity) {
        block.opacity = opacity;
        block.element.style.setProperty('--scroll-opacity', String(opacity));
      }
      if (x !== block.x) {
        block.x = x;
        block.element.style.setProperty('--scroll-x', `${x}px`);
      }
      if (y !== block.y) {
        block.y = y;
        block.element.style.setProperty('--scroll-y', `${y}px`);
      }
    });
  }

  function schedule() {
    if (motion.matches && frame === 0) frame = window.requestAnimationFrame(render);
  }

  function syncMotion() {
    if (motion.matches) {
      schedule();
      return;
    }
    window.cancelAnimationFrame(frame);
    frame = 0;
    for (const block of blocks) {
      block.element.style.removeProperty('--scroll-opacity');
      block.element.style.removeProperty('--scroll-x');
      block.element.style.removeProperty('--scroll-y');
      block.opacity = 1;
      block.x = 0;
      block.y = 0;
    }
  }

  window.addEventListener('scroll', schedule, { passive: true });
  window.addEventListener('resize', schedule, { passive: true });
  window.addEventListener('pageshow', schedule);
  document.addEventListener('focusin', schedule);
  document.addEventListener('focusout', schedule);
  motion.addEventListener('change', syncMotion);

  if ('ResizeObserver' in window) {
    const layout = new ResizeObserver(schedule);
    if (header) layout.observe(header);
    if (content) layout.observe(content);
    blocks.forEach(({ element }) => layout.observe(element));
  }
  syncMotion();
}
