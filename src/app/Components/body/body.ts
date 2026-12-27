import { Component, ElementRef, viewChild } from '@angular/core';
import { RouterLink } from '@angular/router';
import { Artis } from '../artis/artis';
import { MusicCard } from '../music-card/music-card';
import { Bodycontacto } from '../Vistas/bodycontacto/bodycontacto';
import { TRACKS } from '../../data/tracks';

@Component({
  selector: 'app-body',
  imports: [RouterLink, Artis, MusicCard, Bodycontacto],
  templateUrl: './body.html',
  styleUrl: './body.css',
})
export class Body {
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
