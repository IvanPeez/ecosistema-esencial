// Contador de capítulo "0X" que gira como odómetro: el último dígito es una
// columna 0–9 que se desplaza dentro de una ventana de 1em (solo transform).
// El HTML trae la posición inicial en un style inline (sirve sin JS); al
// arrancar, GSAP toma el control con yPercent.
import { gsap } from 'gsap';

export const odoDigits = ['0', '1', '2', '3', '4', '5', '6', '7', '8', '9'];

const reduced = () =>
  typeof matchMedia !== 'undefined' && matchMedia('(prefers-reduced-motion: reduce)').matches;

const colOf = (root: HTMLElement) => root.querySelector<HTMLElement>('[data-odo-col]');

export function initOdo(root: HTMLElement) {
  const col = colOf(root);
  if (!col) return;
  const d = Number(col.style.transform.match(/-?(\d+)0%/)?.[1] ?? 0);
  col.style.transform = '';
  gsap.set(col, { yPercent: -d * 10 });
}

export function rollTo(root: HTMLElement, value: string) {
  const col = colOf(root);
  if (!col) {
    root.textContent = value;
    return;
  }
  const prefix = root.firstChild;
  if (prefix?.nodeType === Node.TEXT_NODE) prefix.textContent = value.slice(0, -1);
  const d = Number(value.slice(-1));
  if (Number.isNaN(d)) return;
  gsap.to(col, {
    yPercent: -d * 10,
    duration: reduced() ? 0 : 0.7,
    ease: 'power3.inOut',
    overwrite: true,
  });
}
