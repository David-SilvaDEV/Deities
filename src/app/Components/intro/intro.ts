import { Component, DestroyRef, ElementRef, afterNextRender, inject, output, signal, viewChild } from '@angular/core';

/** Tramo útil del video: antes hay negro y después el logo queda quieto. */
const START = 1.9;
const END = 5.4;

@Component({
  selector: 'app-intro',
  templateUrl: './intro.html',
  styleUrl: './intro.css',
  host: {
    '[class.leaving]': 'leaving()',
    '(click)': 'finish()',
    '(document:keydown.escape)': 'finish()',
    '(window:wheel)': 'finish()',
    '(window:touchmove)': 'finish()',
  },
})
export class Intro {
  /** Empieza a abrirse la portada. */
  readonly reveal = output<void>();
  /** La apertura ya no se ve y se puede retirar. */
  readonly done = output<void>();

  readonly src = `./assets/Media/Videos/Body/Deitiesvideo1.mp4#t=${START}`;
  readonly leaving = signal(false);

  private readonly video = viewChild.required<ElementRef<HTMLVideoElement>>('video');
  private readonly timers: ReturnType<typeof setTimeout>[] = [];

  constructor() {
    inject(DestroyRef).onDestroy(() => this.timers.forEach(clearTimeout));
    afterNextRender(() => {
      const video = this.video().nativeElement;
      video.muted = true;
      video.play().catch(() => this.finish());
      // Con una conexión lenta nadie se queda esperando frente a una pantalla negra.
      this.timers.push(
        setTimeout(() => video.currentTime <= START + 0.05 && this.finish(), 2500),
        setTimeout(() => this.finish(), 7000),
      );
    });
  }

  progress() {
    if (this.video().nativeElement.currentTime >= END) this.finish();
  }

  finish() {
    if (this.leaving()) return;
    this.leaving.set(true);
    this.reveal.emit();
    this.timers.push(setTimeout(() => this.done.emit(), 900));
  }
}
