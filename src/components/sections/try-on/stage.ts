import { TRY_ON_PRODUCTS } from '@/data/tryOn';
import { addToBag } from '@/lib/shopper';
import styles from './TryOn.module.css';

const COUNT = TRY_ON_PRODUCTS.length;
const SHEET = 2048;
const PLATE_W = 2048;
/** The plates are 1360 tall, but the model's trousers are cut off here. */
const PLATE_CUT = 1292;
const PLATE_H = 1360;

const SWAP_MS = 1200;
const REVEAL_MS = 600;
const AUTOPLAY_HOLD_MS = 2000;
const USER_HOLD_MS = 6000;
const SWIPE_PX = 40;

const EASE_OUT = 'cubic-bezier(.22,.61,.36,1)';

const wrap = (i: number) => ((i % COUNT) + COUNT) % COUNT;
const wait = (ms: number) => new Promise<void>((resolve) => setTimeout(resolve, ms));

interface Layout {
  u: number;
  /** Plate scale and offset. */
  ps: number;
  ox: number;
  oy: number;
  /** Rail packshot scale, slot left edges and vertical centre. */
  s: number;
  slots: [number, number];
  railY: number;
}

function drawPackshot(el: HTMLElement, i: number, k: number) {
  const [x, y, w, h] = TRY_ON_PRODUCTS[i].box;
  el.style.width = `${w * k}px`;
  el.style.height = `${h * k}px`;
  el.style.backgroundSize = `${SHEET * k}px ${SHEET * k}px`;
  el.style.backgroundPosition = `${-x * k}px ${-y * k}px`;
}

/** Runs the try-on loop inside `hero`, which sits below the nav. Returns a function that stops it. */
export function createStage(hero: HTMLElement, nav: HTMLElement): () => void {
  const part = (name: string) => hero.querySelector<HTMLElement>(`[data-part="${name}"]`)!;
  const plates = part('plates');
  const rail = part('rail');
  const copy = part('copy');
  const title = part('title');
  const price = part('price');
  const shop = part('shop');
  const dashes = part('dashes');
  const thumb = part('thumb');
  const pillName = part('pillName');
  const pillColor = part('pillColor');
  const pillPrice = part('pillPrice');
  const size = part('size') as HTMLSelectElement;
  const addLabel = part('addLabel');
  const tiles = part('tiles');
  const [basePlate, ...wear] = Array.from(plates.querySelectorAll<HTMLImageElement>('[data-plate]'));

  const reduced = window.matchMedia('(prefers-reduced-motion: reduce)');
  const listeners = new AbortController();
  const { signal } = listeners;
  const timers = new Set<number>();

  let layout: Layout;
  let active = 0;
  let target: number | null = null; // set while a swap is running
  let queued: number | null = null;
  let flyer: HTMLElement | null = null;
  let pillProduct = 0; // the jacket the cart pill is showing
  let addedTimer = 0;

  let ready = false;
  let hovering = false;
  let pressed = false;
  let inView = true;
  let holdUntil = 0;
  let autoplay = 0;

  const later = (fn: () => void, ms: number) => {
    const id = window.setTimeout(() => {
      timers.delete(id);
      if (!signal.aborted) fn();
    }, ms);
    timers.add(id);
    return id;
  };

  /* ---------- Layout ---------- */

  function measure(): Layout {
    const vw = hero.clientWidth;
    const vh = hero.clientHeight;
    // The hero fills the screen under the nav. Measure the nav only at the top of the page,
    // where it is tallest, so the hero does not resize as the nav shrinks on scroll.
    if (window.scrollY < 30) hero.style.setProperty('--nav-h', `${nav.offsetHeight}px`);

    if (vw < 820) {
      const u = vw / 390;
      // Phones held sideways have no room below the copy, so the model stands beside it.
      const stageTop = vh < 400 ? 8 : copy.offsetTop + shop.offsetTop + shop.offsetHeight + 8;
      const stageH = Math.max(0, vh - 82 - stageTop);
      const ps = Math.min(stageH / 1080, (0.64 * vw) / 600);
      return {
        u,
        ps,
        ox: 0.39 * vw - 1012 * ps,
        oy: stageTop - 120 * ps,
        s: 0.29 * ps,
        slots: [vw - 102 * u, vw - 10 * u],
        railY: stageTop + 0.4 * stageH,
      };
    }

    const u = Math.min(vw / 1440, vh / 900);
    const ps = Math.max(vw / PLATE_W, vh / PLATE_CUT);
    const centred = (vh - PLATE_H * ps) / 2;
    return {
      u,
      ps,
      ox: (vw - PLATE_W * ps) / 2,
      // Keep the head clear of the nav and the trousers' cut edge off the bottom.
      oy: Math.min(0, Math.max(centred, 18 * u - 150 * ps, vh - PLATE_CUT * ps)),
      s: 0.335 * u,
      slots: [vw - 393 * u, vw - 120 * u],
      railY: vh / 2 - 13 * u,
    };
  }

  function applyLayout() {
    layout = measure();
    const { ps, ox, oy, s, slots, railY, u } = layout;
    plates.style.transform = `translate(${ox}px, ${oy}px) scale(${ps})`;
    const phone = hero.clientWidth < 820;
    dashes.style.left = `${slots[0]}px`;
    dashes.style.top = `${phone ? railY + 500 * s : hero.clientHeight / 2 + 190 * u}px`;
    Array.from(rail.children).forEach((el, slot) => placePackshot(el as HTMLElement, slot));
    drawThumb(target ?? active);
  }

  function placePackshot(el: HTMLElement, slot: number) {
    const i = Number(el.dataset.product);
    drawPackshot(el, i, layout.s);
    el.style.left = `${layout.slots[slot]}px`;
    el.style.top = `${layout.railY - (TRY_ON_PRODUCTS[i].box[3] * layout.s) / 2}px`;
  }

  function createPackshot(i: number, slot: number): HTMLElement {
    const el = document.createElement('button');
    el.type = 'button';
    el.className = styles.packshot;
    el.dataset.product = String(i);
    el.dataset.hold = '';
    el.setAttribute('aria-label', `Try on ${TRY_ON_PRODUCTS[i].cartName}`);
    placePackshot(el, slot);
    return el;
  }

  function buildRail(current: number, animate: boolean) {
    rail.replaceChildren(createPackshot(wrap(current + 1), 0), createPackshot(wrap(current + 2), 1));
    if (!animate) return;
    Array.from(rail.children).forEach((el) =>
      el.animate(
        [
          { transform: `translateX(${45 * layout.u}px)`, opacity: 0 },
          { transform: 'none', opacity: 1 },
        ],
        { duration: 350, easing: EASE_OUT }
      )
    );
  }

  /* ---------- Product details ---------- */

  function drawThumb(i: number) {
    const [, , w, h] = TRY_ON_PRODUCTS[i].box;
    const shot = document.createElement('div');
    shot.className = styles.shot;
    drawPackshot(shot, i, (0.92 * thumb.clientWidth) / Math.max(w, h));
    thumb.replaceChildren(shot);
  }

  function setPill(i: number) {
    const product = TRY_ON_PRODUCTS[i];
    pillProduct = i;
    drawThumb(i);
    pillName.textContent = product.cartName;
    pillColor.textContent = product.color;
    pillPrice.textContent = product.price;
  }

  function setDash(i: number) {
    Array.from(dashes.children).forEach((el, n) => el.classList.toggle(styles.dashOn, n === i));
  }

  function setLine(mask: HTMLElement, text: string) {
    const span = document.createElement('span');
    span.textContent = text;
    mask.replaceChildren(span);
  }

  function rollLine(mask: HTMLElement, text: string) {
    const old = mask.lastElementChild as HTMLElement;
    old.classList.add(styles.leaving);
    old.animate([{ transform: 'none' }, { transform: 'translateY(-105%)' }], {
      delay: 100,
      duration: 250,
      easing: 'cubic-bezier(.55,0,.8,.3)',
      fill: 'forwards',
    });
    later(() => old.remove(), 360);

    const next = document.createElement('span');
    next.textContent = text;
    mask.append(next);
    next.animate([{ transform: 'translateY(105%)' }, { transform: 'none' }], {
      delay: 350,
      duration: 450,
      easing: EASE_OUT,
      fill: 'backwards',
    });
  }

  /** Puts product `i` on screen with no animation. */
  function show(i: number) {
    active = i;
    wear.forEach((plate, n) => {
      plate.classList.toggle(styles.on, n === i);
      plate.style.zIndex = '';
    });
    setLine(title, TRY_ON_PRODUCTS[i].title);
    setLine(price, TRY_ON_PRODUCTS[i].price);
    buildRail(i, false);
    setDash(i);
    setPill(i);
  }

  /* ---------- Swap ---------- */

  function fly(to: number) {
    const { ps, ox, oy, s, slots, railY } = layout;
    const inRail = Array.from(rail.children).find(
      (el) => Number((el as HTMLElement).dataset.product) === to
    ) as HTMLElement | undefined;
    const slot = inRail ? Array.from(rail.children).indexOf(inRail) : 0;
    const el = inRail ?? createPackshot(to, 0);

    // In the hero itself, so refilling the rail cannot cut the flight short.
    flyer = el;
    el.classList.add(styles.flyer);
    el.tabIndex = -1;
    hero.append(el);

    Array.from(rail.children).forEach((other) =>
      other.animate([{ opacity: 1 }, { opacity: 0 }], { delay: 100, duration: 200, fill: 'forwards' })
    );

    const dx = ox + 1012 * ps - (slots[slot] + (TRY_ON_PRODUCTS[to].box[2] * s) / 2);
    const dy = oy + 710 * ps - railY;
    const k = (0.86 * 600 * ps) / (760 * s);
    el.animate(
      [{ transform: 'none' }, { transform: `translate(${dx}px, ${dy}px) scale(${k})` }],
      { delay: 60, duration: 950, easing: 'cubic-bezier(.22,.9,.3,1)', fill: 'both' }
    );
    const start: Keyframe[] = inRail
      ? [{ opacity: 1, offset: 0 }]
      : [{ opacity: 0, offset: 0 }, { opacity: 1, offset: 0.18 }];
    el.animate(
      [...start, { opacity: 1, offset: 0.45 }, { opacity: 0.6, offset: 0.72 }, { opacity: 0, offset: 1 }],
      { delay: 60, duration: 1010, easing: 'ease-in-out', fill: 'both' }
    );
    later(() => el.remove(), 1070);
  }

  function runSwap(from: number, to: number) {
    const product = TRY_ON_PRODUCTS[to];

    wear[from].style.zIndex = '1';
    wear[to].style.zIndex = '2';
    wear[to].classList.add(styles.on);
    const fade = wear[to].animate([{ opacity: 0 }, { opacity: 1 }], {
      delay: 420,
      duration: 760,
      easing: 'cubic-bezier(.45,0,.25,1)',
      fill: 'backwards',
    });
    // Only drop the old jacket once the new one is solid, so the tee never shows.
    fade.onfinish = () => wear[from].classList.remove(styles.on);

    rollLine(title, product.title);
    rollLine(price, product.price);
    fly(to);

    later(() => {
      buildRail(to, true);
      setDash(to);
      const faded = [thumb, pillName, pillColor, pillPrice];
      const out = faded.map((el) =>
        el.animate([{ opacity: 1 }, { opacity: 0 }], { duration: 150, fill: 'forwards' })
      );
      later(() => {
        setPill(to);
        out.forEach((animation) => animation.cancel());
        faded.forEach((el) => el.animate([{ opacity: 0 }, { opacity: 1 }], { duration: 150 }));
      }, 150);
    }, 600);

    later(() => {
      fade.finish();
      wear[from].classList.remove(styles.on);
      wear[from].style.zIndex = '';
      wear[to].style.zIndex = '';
      active = to;
      target = null;
      const next = queued;
      queued = null;
      if (next !== null && next !== active) startSwap(next);
      else scheduleAutoplay();
    }, SWAP_MS);
  }

  function startSwap(to: number) {
    window.clearTimeout(autoplay);
    if (reduced.matches) {
      show(to);
      return;
    }
    target = to;
    const from = active;
    const plate = wear[to];
    if (plate.complete) {
      runSwap(from, to);
      return;
    }
    // On a slow connection, wait for the photo rather than fading to nothing.
    plate.decode().catch(() => {}).then(() => {
      if (!signal.aborted) runSwap(from, to);
    });
  }

  function request(to: number) {
    if (target !== null) queued = to === target ? null : to;
    else if (to !== active) startSwap(to);
  }

  const step = (direction: 1 | -1) => request(wrap((queued ?? target ?? active) + direction));

  /* ---------- Autoplay ---------- */

  function scheduleAutoplay() {
    window.clearTimeout(autoplay);
    if (!ready || signal.aborted || reduced.matches) return;
    const delay = Math.max(AUTOPLAY_HOLD_MS, holdUntil - performance.now());
    autoplay = window.setTimeout(() => {
      // When paused, whatever lifts the pause schedules the next run.
      if (target !== null || hovering || pressed || document.hidden || !inView) return;
      step(1);
    }, delay);
  }

  function userInput() {
    holdUntil = performance.now() + USER_HOLD_MS;
    if (target === null) scheduleAutoplay();
  }

  function setHovering(value: boolean) {
    if (hovering === value) return;
    hovering = value;
    if (!hovering && target === null) scheduleAutoplay();
  }

  /* ---------- Input ---------- */

  let startX = 0;
  let startY = 0;
  let dragged = false;

  function onPointerDown(event: PointerEvent) {
    if (!event.isPrimary) return;
    pressed = true;
    dragged = false;
    startX = event.clientX;
    startY = event.clientY;
  }

  function onPointerUp(event: PointerEvent) {
    if (!pressed || !event.isPrimary) return;
    pressed = false;
    const dx = event.clientX - startX;
    const dy = event.clientY - startY;
    dragged = Math.hypot(dx, dy) > SWIPE_PX;
    if (event.type === 'pointerup' && dragged) {
      // Vertical movement scrolls the page; sideways drags change the jacket.
      if (Math.abs(dx) > Math.abs(dy)) {
        userInput();
        step(dx < 0 ? 1 : -1);
      }
    }
    if (target === null) scheduleAutoplay();
  }

  function onClick(event: MouseEvent) {
    if (dragged && event.detail > 0) {
      dragged = false;
      event.preventDefault();
      event.stopPropagation();
      return;
    }
    if ((event.target as Element).closest('[data-part="add"]')) {
      addPillProduct();
      return;
    }
    const shot = (event.target as Element).closest<HTMLElement>('[data-product]');
    if (!shot) return;
    userInput();
    request(Number(shot.dataset.product));
  }

  function addPillProduct() {
    const product = TRY_ON_PRODUCTS[pillProduct];
    addToBag({ productId: product.productId, size: size.value, color: product.color });
    addLabel.textContent = 'Added to bag';
    window.clearTimeout(addedTimer);
    addedTimer = window.setTimeout(() => (addLabel.textContent = 'Add to cart'), 1600);
  }

  function onKeyDown(event: KeyboardEvent) {
    if (event.metaKey || event.ctrlKey || event.altKey) return;
    if (!inView || (event.target as Element).closest?.('input, textarea, select')) return;
    // Up and down stay with the page, so it can scroll.
    const next = event.key === 'ArrowRight';
    const previous = event.key === 'ArrowLeft';
    if (!next && !previous) return;
    event.preventDefault();
    userInput();
    step(next ? 1 : -1);
  }

  function listen() {
    window.addEventListener('keydown', onKeyDown, { signal });
    hero.addEventListener('pointerdown', onPointerDown, { signal });
    window.addEventListener('pointerup', onPointerUp, { signal });
    window.addEventListener('pointercancel', onPointerUp, { signal });
    hero.addEventListener('click', onClick, { capture: true, signal });
    hero.addEventListener(
      'pointerover',
      (event) => {
        if (event.pointerType === 'mouse') {
          setHovering(Boolean((event.target as Element).closest('[data-hold]')));
        }
      },
      { signal }
    );
    hero.addEventListener('pointerleave', () => setHovering(false), { signal });
    document.addEventListener(
      'visibilitychange',
      () => {
        if (!document.hidden && target === null) scheduleAutoplay();
      },
      { signal }
    );
    reduced.addEventListener('change', () => target === null && scheduleAutoplay(), { signal });
  }

  /* ---------- Loading reveal ---------- */

  async function reveal() {
    const decoded = Promise.all([basePlate, wear[0]].map((img) => img.decode().catch(() => {})));
    await Promise.race([decoded, wait(1800)]);
    if (signal.aborted) return;

    if (!reduced.matches) {
      const order = Array.from(tiles.children as HTMLCollectionOf<HTMLElement>).filter(
        (tile) => tile.offsetParent !== null || tile.getClientRects().length > 0
      );
      for (let i = order.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [order[i], order[j]] = [order[j], order[i]];
      }
      const started = performance.now();
      let hidden = 0;
      const frame = () => {
        if (signal.aborted) return;
        const due = Math.min(order.length, ((performance.now() - started) / REVEAL_MS) * order.length);
        while (hidden < due) order[hidden++].style.visibility = 'hidden';
        if (hidden < order.length) requestAnimationFrame(frame);
        else tiles.style.display = 'none';
      };
      requestAnimationFrame(frame);
      later(() => (tiles.style.display = 'none'), 1000);
    }

    later(() => {
      ready = true;
      if (target === null) scheduleAutoplay();
    }, REVEAL_MS);
  }

  /* ---------- Start ---------- */

  applyLayout();
  show(0);
  listen();
  const resize = new ResizeObserver(applyLayout);
  resize.observe(hero);
  resize.observe(copy); // the phone stage starts below the button, which moves when fonts load
  window.addEventListener('resize', applyLayout, { signal });
  // Pause while the visitor is looking at the products further down.
  const visibility = new IntersectionObserver(
    ([entry]) => {
      inView = entry.isIntersecting;
      if (inView && target === null) scheduleAutoplay();
    },
    { threshold: 0.5 }
  );
  visibility.observe(hero);
  reveal();

  return () => {
    listeners.abort();
    resize.disconnect();
    visibility.disconnect();
    window.clearTimeout(autoplay);
    window.clearTimeout(addedTimer);
    timers.forEach((id) => window.clearTimeout(id));
    flyer?.remove();
    rail.replaceChildren();
  };
}
