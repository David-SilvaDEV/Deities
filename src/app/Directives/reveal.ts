import { Directive, ElementRef, OnDestroy, afterNextRender, effect, inject, input } from '@angular/core';

/**
 * - words: el título sube palabra por palabra.
 * - letters: igual, letra por letra.
 * - rise / slide: entra desde abajo o desde la derecha.
 * - curtain: la imagen se descubre como un telón.
 * - focus: aparece en su sitio, de borroso a nítido.
 * - light: cada palabra se ilumina según avanza el scroll.
 * - none: sin animación, visible de inmediato.
 */
export type RevealKind = 'words' | 'letters' | 'rise' | 'slide' | 'curtain' | 'focus' | 'light' | 'none';

const STEP = 90;
const MAX_STEPS = 6;

let observer: IntersectionObserver | undefined;

/** Un solo observador para toda la web: lo que aparece a la vez entra escalonado. */
function shared(): IntersectionObserver {
  return (observer ??= new IntersectionObserver(
    (entries) => {
      let order = 0;
      for (const { target, isIntersecting, boundingClientRect } of entries) {
        const el = target as HTMLElement;
        if (isIntersecting) {
          el.style.setProperty('--wait', `${Math.min(order++, MAX_STEPS) * STEP}ms`);
          el.classList.add('in');
        } else if (boundingClientRect.bottom < 0) {
          // Ya quedó arriba (se saltó con un enlace): se muestra sin animar.
          el.classList.remove('rv');
        } else {
          continue;
        }
        observer!.unobserve(el);
      }
    },
    { rootMargin: '0px 0px -7% 0px' },
  ));
}

function canAnimate(): boolean {
  return (
    typeof IntersectionObserver !== 'undefined' &&
    (window.matchMedia?.('(prefers-reduced-motion: no-preference)').matches ?? false)
  );
}

/** Separa un texto fijo en piezas animables y conserva los espacios para lectores de pantalla. */
function split(el: HTMLElement, by: 'words' | 'letters') {
  const text = el.textContent!.trim();
  const parts = by === 'words' ? text.split(/\s+/) : [...text];
  if (by === 'letters') {
    el.setAttribute('role', 'img');
    el.setAttribute('aria-label', text);
  }
  el.style.setProperty('--n', `${parts.length}`);
  el.replaceChildren(
    ...parts.flatMap((part, i) => {
      const outer = document.createElement('span');
      const inner = document.createElement('span');
      outer.className = 'rv-part';
      outer.style.setProperty('--i', `${i}`);
      inner.textContent = part;
      outer.append(inner);
      return by === 'words' && i ? [' ', outer] : [outer];
    }),
  );
}

@Directive({ selector: '[appReveal]' })
export class Reveal implements OnDestroy {
  readonly appReveal = input.required<RevealKind>();
  private readonly el: HTMLElement = inject<ElementRef<HTMLElement>>(ElementRef).nativeElement;

  constructor() {
    afterNextRender(() => {
      const kind = this.appReveal();
      if (kind === 'none' || !canAnimate()) return;
      if (kind === 'words' || kind === 'light') split(this.el, 'words');
      if (kind === 'letters') split(this.el, 'letters');
      this.el.classList.add('rv', `rv-${kind}`);
      // «light» avanza con el scroll desde el CSS; no necesita observador.
      if (kind !== 'light') shared().observe(this.el);
    });
    effect(() => {
      if (this.appReveal() === 'none') this.stop();
    });
  }

  ngOnDestroy() {
    observer?.unobserve(this.el);
  }

  private stop() {
    observer?.unobserve(this.el);
    this.el.classList.remove('rv');
  }
}
