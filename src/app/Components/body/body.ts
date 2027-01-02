import { Component, ElementRef, inject, signal, viewChild } from '@angular/core';
import { Reveal } from '../../Directives/reveal';
import { RouterLink } from '@angular/router';
import { Intro } from '../intro/intro';
import { Lanzamiento } from '../lanzamiento/lanzamiento';
import { Artis } from '../artis/artis';
import { MusicCard } from '../music-card/music-card';
import { Bodycontacto } from '../Vistas/bodycontacto/bodycontacto';
import { TRACKS } from '../../data/tracks';

/** La apertura sale al entrar a la web, no cada vez que se vuelve al inicio. */
let introPending = true;

function takeIntro(): boolean {
  const show =
    introPending &&
    // El video de apertura es negro: en modo claro se entra directo.
    document.documentElement.dataset['modo'] !== 'claro' &&
    !location.hash &&
    (window.matchMedia?.('(prefers-reduced-motion: no-preference)').matches ?? false);
  introPending = false;
  return show;
}
import { TemaService } from '../../Services/tema';

@Component({
  selector: 'app-body',
  imports: [Reveal, RouterLink, Intro, Lanzamiento, Artis, MusicCard, Bodycontacto],
  templateUrl: './body.html',
  styleUrl: './body.css',
})
export class Body {
  readonly tema = inject(TemaService);
  readonly intro = signal(takeIntro());
  readonly waiting = signal(this.intro());
  readonly tracks = TRACKS.slice(0, 8);
  private readonly art = viewChild.required<ElementRef<HTMLElement>>('art');

  /** Con ratón, la luz sigue al cursor. En pantallas táctiles recorre las estatuas sola. */
  light(event: PointerEvent) {
    if (event.pointerType !== 'mouse') return;
    const el = this.art().nativeElement;
    const box = el.getBoundingClientRect();
    el.classList.add('held');
    el.style.setProperty('--lx', `${((event.clientX - box.left) / box.width) * 100}%`);
    el.style.setProperty('--ly', `${((event.clientY - box.top) / box.height) * 100}%`);
  }

  release() {
    const el = this.art().nativeElement;
    el.classList.remove('held');
    el.style.removeProperty('--lx');
    el.style.removeProperty('--ly');
  }
}
