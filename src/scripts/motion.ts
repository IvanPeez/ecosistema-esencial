// Animaciones de la landing (PROJECT_BRIEF §7). Lenis + GSAP ScrollTrigger.
//
// Reglas: solo se anima transform y opacity (el blur es un crossfade con una
// imagen ya desenfocada). Con prefers-reduced-motion este módulo no hace nada:
// sin Lenis, sin pin, sin scrub; las portadas quedan quietas con el velo puesto
// (CSS .reduced-motion).
//
// Piezas:
//  1. Lenis sincronizado con ScrollTrigger.
//  2. Intro: entrada (logo → cala desde el blur → palabras por líneas), saltable,
//     y parallax de capas (el texto va más lento que la cala, que escala a 1.08).
//  3. Portadas: el stage es sticky (CSS). Con el scroll la foto escala 1 → 1.12,
//     pasa a la versión desenfocada, entra el velo y el grano, y el título sube y
//     se desvanece. El contenido sube encima del fondo ya opaco.
//  4. Cambio de línea como cambio de escena: al llegar al borde de una línea un
//     telón cubre la pantalla con el número y el nombre, la página salta detrás
//     y el telón se abre sobre la portada nueva. Nunca se ve un scroll entre líneas.
//  5. Reveals en stagger y contadores de las cifras doradas.
//  6. Carrusel de referencias pinneado en desktop (scroll vertical → horizontal).
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import Lenis from 'lenis';

declare global {
  interface Window {
    __motionReady?: boolean;
  }
}

const html = document.documentElement;
const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches;

function init() {
  gsap.registerPlugin(ScrollTrigger);
  if (import.meta.env.DEV) Object.assign(window, { ScrollTrigger, gsap });
  ScrollTrigger.config({ ignoreMobileResize: true });

  // Primero solo lo que se ve al abrir (Lenis + intro). El resto (portadas,
  // escenas, reveals, contadores, carruseles) se monta cuando la página terminó de
  // cargar y el hilo principal está libre: así no compite con el LCP ni suma TBT.
  // Sus estados iniciales ya están en CSS (html.js-motion), sin parpadeo.
  const lenis = setupLenis();
  setupIntro();
  whenIdle(() => guarded(() => setupRest(lenis)));
}

function setupRest(lenis: Lenis) {
  setupCovers();
  setupCarousels(lenis);
  setupReveals();
  setupCounters();

  // Orden de cálculo: pins primero (refreshPriority), luego por posición
  ScrollTrigger.sort();
  ScrollTrigger.refresh();
  document.fonts.ready.then(() => ScrollTrigger.refresh());
  setupScenes(lenis);
}

function whenIdle(fn: () => void) {
  const run = () =>
    'requestIdleCallback' in window ? requestIdleCallback(fn, { timeout: 1200 }) : setTimeout(fn, 150);
  if (document.readyState === 'complete') run();
  else addEventListener('load', run, { once: true });
}

/** Si algo falla, se vuelve al diseño estático (nada queda oculto a medio animar). */
function guarded(fn: () => void) {
  try {
    fn();
  } catch (err) {
    console.error('[motion] se desactivan las animaciones:', err);
    ScrollTrigger.getAll().forEach((st) => st.kill(true));
    gsap.globalTimeline.clear();
    html.classList.remove('js-motion');
    document.querySelectorAll<HTMLElement>('main [style], footer [style]').forEach((el) =>
      gsap.set(el, { clearProps: 'opacity,transform,visibility' }),
    );
  }
}

// ── 1. Lenis ──────────────────────────────────────────────────────────────
function setupLenis() {
  const lenis = new Lenis({
    autoRaf: false,
    anchors: true,
    // El táctil también lo mueve Lenis (con su propia inercia). La inercia nativa
    // de iOS no se puede frenar desde JS: seguía empujando después del salto de
    // escena (parpadeo y aterrizaje más abajo de la portada). Con syncTouch,
    // lenis.stop() detiene todo en seco y la barra del navegador queda quieta.
    syncTouch: true,
    syncTouchLerp: 0.09,
    // Scroll propio del popover del índice. El carrusel solo se deja nativo en
    // horizontal (data-lenis-prevent-horizontal): el gesto vertical sobre él sigue
    // siendo de Lenis y no deja inercia nativa en la página.
    prevent: (node) => !!node.closest?.('[popover]'),
  });
  lenis.on('scroll', ScrollTrigger.update);
  gsap.ticker.add((time) => lenis.raf(time * 1000));
  gsap.ticker.lagSmoothing(0);
  return lenis;
}

// ── 2. Intro ──────────────────────────────────────────────────────────────
function setupIntro() {
  const hero = document.querySelector<HTMLElement>('[data-intro-hero]');
  if (!hero) return;
  const cala = hero.querySelector<HTMLElement>('[data-intro-cala]')!;
  const sharp = cala.querySelector<HTMLElement>('.intro__cala-sharp');
  const blur = cala.querySelector<HTMLElement>('.intro__cala-blur');
  const pics = [blur, sharp].filter(Boolean) as HTMLElement[];
  const lines = gsap.utils.toArray<HTMLElement>('[data-intro-line]', hero);
  const rules = gsap.utils.toArray<HTMLElement>('[data-intro-rule]', hero);
  const top = hero.querySelector<HTMLElement>('.intro__top');
  const desc = hero.querySelector<HTMLElement>('.intro__desc');
  const bottom = hero.querySelector<HTMLElement>('.intro__bottom');
  const logo = bottom?.querySelector<HTMLElement>('.intro__logo');
  const cta = bottom?.querySelector<HTMLElement>('.cta');

  const finalState = () => {
    gsap.set(lines, { y: 0, yPercent: 0 });
    gsap.set(rules, { scaleX: 1 });
    gsap.set([top, desc, bottom, logo, cta, sharp].filter(Boolean), { opacity: 1, y: 0 });
    if (blur) gsap.set(blur, { opacity: 0 });
  };

  // La entrada solo corre si la página abre arriba (no al volver a mitad de página)
  if (scrollY > innerHeight * 0.5) {
    finalState();
  } else {
    // ≤ 1.8 s. La imagen LCP (cala nítida) es visible desde ~0.5 s.
    // La cala entra solo con crossfade de opacidad (blur → nítida) sobre capas del
    // compositor: escalar dos imágenes a pantalla completa costaba ~1.4 s de
    // trabajo de render en un móvil medio (medido con Lighthouse).
    gsap.set(pics, { willChange: 'opacity' });
    const tl = gsap.timeline({ defaults: { ease: 'power3.out' } });
    tl.set(bottom, { opacity: 1 })
      .set([logo, cta].filter(Boolean), { opacity: 0 })
      .fromTo(logo ?? {}, { opacity: 0, y: 12 }, { opacity: 1, y: 0, duration: 0.5 }, 0.1)
      .to(blur ?? {}, { opacity: 1, duration: 0.45, ease: 'power1.out' }, 0.2)
      .to(sharp ?? {}, { opacity: 1, duration: 0.8, ease: 'power1.inOut' }, 0.5)
      .to(blur ?? {}, { opacity: 0, duration: 0.4, ease: 'power1.in' }, 1.1)
      .fromTo(lines, { y: 0, yPercent: 105 }, { yPercent: 0, duration: 0.9, stagger: 0.12 }, 0.6)
      .fromTo(rules, { scaleX: 0 }, { scaleX: 1, duration: 0.8, ease: 'power2.inOut', stagger: 0.12 }, 0.85)
      .to([top, desc].filter(Boolean), { opacity: 1, duration: 0.6, ease: 'power1.out' }, 1.0)
      .to(cta ?? {}, { opacity: 1, duration: 0.5, ease: 'power1.out' }, 1.15);

    // Saltable: cualquier interacción la completa
    const events = ['pointerdown', 'keydown', 'wheel', 'touchstart'] as const;
    const skip = () => {
      tl.progress(1);
      events.forEach((e) => removeEventListener(e, skip));
    };
    events.forEach((e) => addEventListener(e, skip, { passive: true }));
    tl.eventCallback('onComplete', () => {
      events.forEach((e) => removeEventListener(e, skip));
      gsap.set(pics, { willChange: 'auto' });
    });
  }

  // Parallax: la cala escala 1 → 1.08 y el texto se queda atrás (más lento)
  // Todo el bloque de texto (barra superior, título, descripción, logo y CTA) se
  // mueve junto: si solo bajaran algunas piezas, se montarían sobre las demás.
  const drift = gsap.utils.toArray<HTMLElement>('.intro__top, .intro__title, .intro__desc, .intro__bottom', hero);
  gsap
    .timeline({ scrollTrigger: { trigger: hero, start: 'top top', end: 'bottom top', scrub: true } })
    .to(cala, { scale: 1.08, ease: 'none' }, 0)
    .to(drift, { y: () => hero.offsetHeight * 0.22, ease: 'none' }, 0);
}

// ── 3. Velo de portada ────────────────────────────────────────────────────
// Opacidad final del segundo velo. Sobre el --veil de .72 deja ~.90 de opacidad
// total: con eso el texto gris (--color-muted) pasa AA (≥ 4.5:1) incluso sobre la
// zona más clara de cualquier portada (medido sobre los portada-blur).
const DEEP_VEIL = 0.9;

function setupCovers() {
  const grainTarget = parseFloat(getComputedStyle(html).getPropertyValue('--grain-veil')) || 0.12;

  for (const chapter of document.querySelectorAll<HTMLElement>('[data-chapter]')) {
    const stage = chapter.querySelector<HTMLElement>('[data-stage]');
    const cover = chapter.querySelector<HTMLElement>('[data-cover]');
    if (!stage || !cover) continue;
    const imgs = stage.querySelectorAll<HTMLElement>('.stage__img');
    const blur = stage.querySelector<HTMLElement>('.cover-blur');
    const veil = stage.querySelector<HTMLElement>('[data-stage-veil]');
    const deep = stage.querySelector<HTMLElement>('[data-stage-deep]');
    const grain = stage.querySelector<HTMLElement>('[data-stage-grain]');
    const fades = cover.querySelectorAll<HTMLElement>('[data-cover-fade]');

    gsap
      .timeline({
        defaults: { ease: 'none' },
        scrollTrigger: { trigger: cover, start: 'top top', end: 'bottom top', scrub: true },
      })
      .to(imgs, { scale: 1.12, duration: 1 }, 0)
      .to(blur, { opacity: 1, duration: 0.8 }, 0)
      .to(veil, { opacity: 1, duration: 1 }, 0)
      .to(grain, { opacity: grainTarget, duration: 1 }, 0)
      // .72 → ~.90 de opacidad total (ver DEEP_VEIL)
      .to(deep, { opacity: DEEP_VEIL, duration: 0.4 }, 0.6)
      .to(fades, { y: () => -cover.offsetHeight * 0.15, opacity: 0, duration: 0.6 }, 0);
  }
}

// ── 4. Cambio de escena entre líneas ──────────────────────────────────────
// El paso de una línea a otra no se ve como scroll. Al llegar al borde:
//   1. el scroll se congela y un telón opaco cubre la pantalla (clip-path) con
//      el número y el nombre de la línea que viene;
//   2. detrás del telón la página salta a la portada nueva;
//   3. el telón se abre y la foto se asienta (escala 1.08 → 1).
// Se guarda en qué escena está el usuario (0 = intro, 1…n = líneas) y se mide
// contra sus bordes, no contra una franja de pantalla: así un deslizamiento
// rápido en el celular no se salta el cambio ni dispara el contrario.
//   · Bajando: cuando la portada siguiente asoma un 4 % sobre la barra del índice.
//   · Subiendo: cuando se sube un 12 % de pantalla por encima de la portada
//     actual; aterriza al final de la línea anterior.
// Mientras el telón está puesto la posición queda fija (se reafirma en cada
// frame): la inercia del dedo en iOS no puede mover ni deshacer el salto.
// No se usa overflow: hidden para frenar (en móvil hace saltar la barra del
// navegador); Lenis detenido ya cancela el táctil y la rueda.
function setupScenes(lenis: Lenis) {
  const curtain = document.querySelector<HTMLElement>('[data-transit]');
  if (!curtain) return;
  const tNum = curtain.querySelector<HTMLElement>('[data-transit-num]');
  const tName = curtain.querySelector<HTMLElement>('[data-transit-name]');
  const tLabel = curtain.querySelector<HTMLElement>('[data-transit-label]');
  const tRule = curtain.querySelector<HTMLElement>('[data-transit-rule]');

  const chapters = [...document.querySelectorAll<HTMLElement>('[data-chapter]')].map((el) => ({
    el,
    media: el.querySelector<HTMLElement>('[data-stage-media]'),
    numero: el.dataset.chapter ?? '',
    nombre: el.querySelector('.cover__name')?.textContent?.trim() ?? '',
  }));
  const INICIO = { numero: '', nombre: 'Ecosistema Esencial' };
  const bar = document.querySelector<HTMLElement>('[data-cindex]');
  const topOf = (el: HTMLElement) => el.getBoundingClientRect().top + scrollY;
  /** Inicio de la escena i en px de documento (0 = intro). */
  const startOf = (i: number) => (i === 0 ? 0 : topOf(chapters[i - 1]!.el));
  /** Escena en la que cae una posición: la última cuyo inicio ya pasó. */
  const sceneAt = (y: number) => {
    let s = 0;
    for (let i = 1; i <= chapters.length; i++) if (startOf(i) <= y + 2) s = i;
    return s;
  };

  const SHUT = { down: 'inset(100% 0% 0% 0%)', up: 'inset(0% 0% 100% 0%)' };
  const OPEN = 'inset(0% 0% 0% 0%)';
  let busy = false;
  let cur = sceneAt(scrollY);
  /** Posición fija mientras dura la escena (null = libre). */
  let hold: number | null = null;

  const pin = () => {
    if (hold !== null && Math.abs(scrollY - hold) > 1) scrollTo(0, hold);
  };
  gsap.ticker.add(() => {
    if (busy) pin();
  });

  /** Cambia a la escena `to`. Bajando aterriza en su portada; subiendo, en el final de esa línea. */
  const go = (to: number, dir: 1 | -1, atStart = dir > 0) => {
    if (busy || to < 0 || to > chapters.length) return;
    busy = true;
    hold = scrollY;
    lenis.stop();
    const c = to > 0 ? chapters[to - 1]! : null;
    const label = c ?? INICIO;
    if (tNum) tNum.textContent = label.numero;
    if (tName) tName.textContent = label.nombre;
    const from = dir > 0 ? SHUT.down : SHUT.up;
    const end = dir > 0 ? SHUT.up : SHUT.down;
    // Al final de una línea la foto ya está tapada por el contenido: el
    // asentamiento de escala solo aplica cuando se aterriza en la portada.
    const media = atStart ? c?.media : null;

    gsap
      .timeline({
        defaults: { ease: 'power3.inOut' },
        onComplete: () => {
          gsap.set(curtain, { autoAlpha: 0, clipPath: from });
          hold = null;
          busy = false;
          lenis.start();
        },
      })
      .set(curtain, { autoAlpha: 1, clipPath: from })
      .to(curtain, { clipPath: OPEN, duration: 0.5 }, 0)
      .fromTo(tLabel, { opacity: 0, y: 24 * dir }, { opacity: 1, y: 0, duration: 0.5, ease: 'power3.out' }, 0.25)
      .fromTo(tRule, { scaleX: 0 }, { scaleX: 1, duration: 0.6, ease: 'power2.inOut' }, 0.3)
      // Salto con la pantalla tapada; desde aquí la posición nueva queda fija
      .add(() => {
        const y = atStart ? startOf(to) : startOf(to + 1) - innerHeight;
        hold = Math.max(0, Math.round(y));
        lenis.scrollTo(hold, { immediate: true, force: true });
        pin();
        cur = to;
        ScrollTrigger.update();
      }, 0.55)
      .to(tLabel, { opacity: 0, y: -24 * dir, duration: 0.35, ease: 'power2.in' }, 0.95)
      .to(curtain, { clipPath: end, duration: 0.75 }, 1.1)
      .fromTo(media ?? {}, { scale: 1.08 }, { scale: 1, duration: 1.3, ease: 'power2.out', clearProps: 'scale' }, 1.1);
  };

  // Scroll nativo (no el evento de Lenis, que se salta el primero tras un salto).
  addEventListener(
    'scroll',
    () => {
      if (busy) return pin();
      const y = scrollY;
      const h = innerHeight;
      const far = h * 1.5;
      // Bajando: la portada siguiente asoma por encima de la barra del índice
      if (cur < chapters.length) {
        const next = startOf(cur + 1);
        const peek = y + h - (bar?.offsetHeight ?? 0) - next;
        if (peek > far) cur = sceneAt(y); // salto por teclado o buscador: solo se resincroniza
        else if (peek > h * 0.04) return go(cur + 1, 1);
      }
      // Subiendo: por encima del inicio de la escena actual
      if (cur > 0) {
        const over = startOf(cur) - y;
        if (over > far) cur = sceneAt(y);
        else if (over > h * 0.12) return go(cur - 1, -1);
      }
    },
    { passive: true },
  );
  // Girar el teléfono o un refresh de los pins mueve los bordes
  addEventListener('resize', () => !busy && (cur = sceneAt(scrollY)));

  // Enlaces a una línea (índice fijo y tarjetas de la intro): misma escena.
  // Se captura antes que Lenis para que no haga un scroll largo a través de
  // todas las líneas intermedias.
  document.addEventListener(
    'click',
    (e) => {
      const a = (e.target as Element | null)?.closest?.('a[href^="#"]');
      const i = a ? chapters.findIndex((ch) => '#' + ch.el.id === a.getAttribute('href')) : -1;
      if (i < 0) return;
      e.preventDefault();
      e.stopPropagation();
      document.querySelector<HTMLElement>('#cindex-list:popover-open')?.hidePopover();
      const el = chapters[i]!.el;
      const y = topOf(el);
      if (busy || Math.abs(y - scrollY) < 2) return;
      history.replaceState(null, '', '#' + el.id);
      // Desde un índice siempre se aterriza en la portada, también hacia arriba
      go(i + 1, y > scrollY ? 1 : -1, true);
    },
    { capture: true },
  );
}

// ── 5a. Reveals ───────────────────────────────────────────────────────────
// IntersectionObserver en vez de ~120 ScrollTriggers: no hay que medir nada al
// refrescar. El estado inicial (opacity 0, y 40px) está en global.css bajo
// html.js-motion y se suelta con [data-revealed].
export const REVEAL_SELECTOR = [
  '.chapter__body .block__head > *',
  '.chapter__body .block__body > :not([data-carousel])',
  '.chapter__body .cta-block > *',
  '.intro__lineas > h2',
  '.lcards > li',
  '.cierre__inner > *',
].join(',');

function setupReveals() {
  const targets = [...document.querySelectorAll<HTMLElement>(REVEAL_SELECTOR)];
  const show = (els: HTMLElement[], animate: boolean) => {
    if (!els.length) return;
    if (animate) {
      gsap.fromTo(
        els,
        { opacity: 0, y: 40 },
        { opacity: 1, y: 0, duration: 0.8, ease: 'power3.out', stagger: 0.08, clearProps: 'transform' },
      );
    }
    els.forEach((el) => (el.dataset.revealed = ''));
  };

  // Lo que ya quedó arriba (recarga a mitad de página) se muestra sin animar.
  // Primero todas las lecturas, después las escrituras.
  const above = targets.filter((el) => el.getBoundingClientRect().bottom < 0);
  show(above, false);

  const io = new IntersectionObserver(
    (entries) => {
      const entering = entries
        .filter((e) => e.isIntersecting)
        .map((e) => e.target as HTMLElement)
        .sort((a, b) => (a.compareDocumentPosition(b) & Node.DOCUMENT_POSITION_FOLLOWING ? -1 : 1));
      entering.forEach((el) => io.unobserve(el));
      show(entering, true);
    },
    { rootMargin: '0px 0px -10% 0px' },
  );
  targets.filter((el) => !above.includes(el)).forEach((el) => io.observe(el));
}

// ── 5b. Contadores ────────────────────────────────────────────────────────
// Las cifras vienen como en la cartilla: "5.650" (miles con punto), "2.8" o
// "0,5" (decimales). Se cuenta de 0 al valor respetando ese formato.
function parseCifra(raw: string) {
  const s = raw.trim();
  if (s.includes(',')) {
    const [, dec = ''] = s.split(',');
    return { n: parseFloat(s.replace(',', '.')), decimals: dec.length, decSep: ',', thousands: false };
  }
  if (/\.\d{3}$/.test(s)) return { n: parseFloat(s.replace(/\./g, '')), decimals: 0, decSep: '.', thousands: true };
  const [, dec = ''] = s.split('.');
  return { n: parseFloat(s), decimals: dec.length, decSep: '.', thousands: false };
}

function formatCifra(v: number, f: ReturnType<typeof parseCifra>) {
  let [int, dec] = v.toFixed(f.decimals).split('.');
  if (f.thousands) int = int!.replace(/\B(?=(\d{3})+(?!\d))/g, '.');
  return dec ? `${int}${f.decSep}${dec}` : int!;
}

function setupCounters() {
  const els = [...document.querySelectorAll<HTMLElement>('[data-count]')]
    .map((el) => ({ el, raw: el.textContent ?? '', f: parseCifra(el.textContent ?? '') }))
    .filter(({ f }) => Number.isFinite(f.n) && f.n !== 0);

  // Lecturas primero (ancho final y posición), escrituras después: sin reflows forzados
  const measured = els.map((c) => ({
    ...c,
    width: c.el.getBoundingClientRect().width,
    passed: c.el.getBoundingClientRect().bottom < innerHeight * 0.85,
  }));

  const run = (c: (typeof measured)[number]) => {
    const state = { v: 0 };
    gsap.to(state, {
      v: c.f.n,
      duration: 1.4,
      ease: 'power2.out',
      onUpdate: () => {
        c.el.textContent = formatCifra(state.v, c.f);
      },
    });
  };
  const io = new IntersectionObserver(
    (entries) => {
      for (const e of entries) {
        if (!e.isIntersecting) continue;
        io.unobserve(e.target);
        const c = measured.find((m) => m.el === e.target);
        if (c) run(c);
      }
    },
    { rootMargin: '0px 0px -15% 0px' },
  );

  for (const c of measured) {
    // El lector de pantalla lee el valor final; el número que cuenta es decorativo
    const sr = document.createElement('span');
    sr.className = 'visually-hidden';
    sr.textContent = c.raw.trim();
    c.el.after(sr);
    c.el.setAttribute('aria-hidden', 'true');
    // Ancho fijo del valor final: contar no mueve el layout (CLS)
    c.el.style.display = 'inline-block';
    c.el.style.minInlineSize = `${c.width}px`;
    if (c.passed) continue; // ya visible o arriba: se queda con el valor final
    c.el.textContent = formatCifra(0, c.f);
    io.observe(c.el);
  }
}

// ── 6. Carrusel pinneado (desktop) ────────────────────────────────────────
function setupCarousels(lenis: Lenis) {
  const mm = gsap.matchMedia();
  mm.add('(min-width: 64em)', () => {
    const cleanups: (() => void)[] = [];

    for (const root of document.querySelectorAll<HTMLElement>('[data-carousel]')) {
      const track = root.querySelector<HTMLElement>('.refs__track')!;
      const slides = [...track.children] as HTMLElement[];
      const prev = root.querySelector<HTMLButtonElement>('[data-direction="previous"]')!;
      const next = root.querySelector<HTMLButtonElement>('[data-direction="next"]')!;
      const counter = root.querySelector<HTMLElement>('[data-current]')!;
      const status = root.querySelector<HTMLElement>('[data-status]')!;

      track.scrollLeft = 0;
      track.classList.add('is-pinned');
      root.setAttribute('data-pinned', '');
      const dist = () => Math.max(0, track.scrollWidth - track.clientWidth);
      if (dist() <= 0) {
        track.classList.remove('is-pinned');
        root.removeAttribute('data-pinned');
        continue;
      }

      const bar = () => document.querySelector<HTMLElement>('[data-cindex]')?.offsetHeight ?? 0;
      let index = 0;
      const paint = (i: number) => {
        counter.textContent = String(i + 1).padStart(2, '0');
        prev.disabled = i === 0;
        next.disabled = i === slides.length - 1;
        if (i !== index) status.textContent = `Fragancia ${i + 1} de ${slides.length}`;
        index = i;
      };
      const indexAt = (x: number, progress: number) => {
        if (progress >= 0.999) return slides.length - 1;
        let best = 0;
        slides.forEach((s, i) => {
          if (Math.abs(s.offsetLeft - x) < Math.abs(slides[best]!.offsetLeft - x)) best = i;
        });
        return best;
      };

      const tween = gsap.to(track, {
        x: () => -dist(),
        ease: 'none',
        scrollTrigger: {
          trigger: root,
          pin: root,
          // Centrado en el alto útil (sin la barra del índice)
          start: () => `center ${(innerHeight - bar()) / 2}px`,
          end: () => `+=${dist()}`,
          scrub: true,
          anticipatePin: 1,
          // Los pins agregan alto a la página: se calculan antes que cualquier otro
          // trigger para que los de más abajo (creados antes) midan bien su inicio.
          refreshPriority: 1,
          invalidateOnRefresh: true,
          onUpdate: (self) => paint(indexAt(self.progress * dist(), self.progress)),
        },
      });

      const onGo = (e: Event) => {
        const st = tween.scrollTrigger!;
        const dir = (e as CustomEvent<number>).detail;
        const to = Math.max(0, Math.min(slides.length - 1, index + dir));
        const x = Math.min(dist(), slides[to]!.offsetLeft);
        lenis.scrollTo(st.start + (x / dist()) * (st.end - st.start), { duration: 0.9 });
      };
      root.addEventListener('carousel:go', onGo);
      paint(0);

      cleanups.push(() => {
        root.removeEventListener('carousel:go', onGo);
        track.classList.remove('is-pinned');
        root.removeAttribute('data-pinned');
        gsap.set(track, { clearProps: 'transform' });
        prev.disabled = true;
        next.disabled = false;
        counter.textContent = '01';
      });
    }
    return () => cleanups.forEach((fn) => fn());
  });
}

// Arranque al final del módulo: así todas las constantes ya están inicializadas.
// Si algo falla, se vuelve al diseño estático (nada queda oculto a medio animar).
if (!reduced && html.classList.contains('js-motion')) {
  guarded(init);
  window.__motionReady = html.classList.contains('js-motion');
}
