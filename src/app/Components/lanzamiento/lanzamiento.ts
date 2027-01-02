import { Component, DestroyRef, ElementRef, afterNextRender, effect, inject, signal, viewChild } from '@angular/core';
import { Reveal } from '../../Directives/reveal';
import { PlayerService } from '../../Services/player';
import { LANZAMIENTO } from '../../data/lanzamiento';
import { youtubeApi } from '../player/engines';

/**
 * Video de YouTube que arranca solo al verse y se detiene al salir de la pantalla.
 * Arranca sin sonido: los navegadores no permiten otra cosa.
 */
@Component({
  selector: 'app-lanzamiento',
  imports: [Reveal],
  templateUrl: './lanzamiento.html',
  styleUrl: './lanzamiento.css',
})
export class Lanzamiento {
  readonly video = LANZAMIENTO;
  readonly url = `https://www.youtube.com/watch?v=${LANZAMIENTO.youtube}`;
  readonly poster = `https://i.ytimg.com/vi/${LANZAMIENTO.youtube}/hqdefault.jpg`;
  readonly ready = signal(false);
  readonly failed = signal(false);
  readonly sound = signal(false);

  private readonly music = inject(PlayerService);
  private readonly frame = viewChild.required<ElementRef<HTMLElement>>('frame');
  private readonly host = viewChild.required<ElementRef<HTMLElement>>('host');

  private player: any;
  private requested = false;
  private destroyed = false;
  private visible = false;
  /** Falso si el visitante lo pausó, o si pidió menos movimiento en su dispositivo. */
  private wanted = true;
  private timer: ReturnType<typeof setInterval> | undefined;
  private observer: IntersectionObserver | undefined;

  constructor() {
    afterNextRender(() => {
      if (typeof IntersectionObserver === 'undefined') return;
      this.wanted = !matchMedia('(prefers-reduced-motion: reduce)').matches;
      this.observer = new IntersectionObserver((entries) => this.watch(entries.at(-1)!), {
        threshold: [0, 0.15, 0.5],
      });
      this.observer.observe(this.frame().nativeElement);
    });
    // Si alguien pone una canción, el video sigue en silencio.
    effect(() => {
      if (this.music.current() && this.ready()) this.mute();
    });
    inject(DestroyRef).onDestroy(() => {
      this.destroyed = true;
      this.observer?.disconnect();
      this.drop();
    });
  }

  toggleSound() {
    if (this.sound()) return this.mute();
    this.music.close();
    this.player.unMute();
    this.player.playVideo();
    this.sound.set(true);
  }

  private mute() {
    this.player.mute();
    this.sound.set(false);
  }

  private watch({ isIntersecting, intersectionRatio }: IntersectionObserverEntry) {
    if (isIntersecting && !this.requested) this.create();
    // Arranca con medio video a la vista y se detiene cuando casi ya no se ve.
    const visible = intersectionRatio >= (this.visible ? 0.15 : 0.5);
    if (visible === this.visible) return;
    this.visible = visible;
    if (!this.ready()) return;
    if (!visible) this.player.pauseVideo();
    else if (this.wanted) this.player.playVideo();
  }

  /** YouTube solo se descarga cuando la sección asoma. */
  private create() {
    this.requested = true;
    youtubeApi()
      .then((YT) => {
        if (this.destroyed) return;
        const target = document.createElement('div');
        this.host().nativeElement.append(target);
        this.player = new YT.Player(target, {
          width: '100%',
          height: '100%',
          videoId: this.video.youtube,
          // Sin controles de YouTube: quedarían cortados por la franja. Un toque en el video lo pausa.
          playerVars: { mute: 1, controls: 0, playsinline: 1, rel: 0 },
          events: {
            onReady: () => {
              if (this.destroyed) return;
              this.ready.set(true);
              if (this.visible && this.wanted) this.player.playVideo();
            },
            onStateChange: ({ data }: any) => !this.destroyed && this.changed(data, YT.PlayerState),
            onError: () => !this.destroyed && this.fail(),
          },
        });
      })
      .catch(() => !this.destroyed && this.fail());
  }

  private changed(state: number, { PLAYING, PAUSED, ENDED }: any) {
    clearInterval(this.timer);
    if (state === ENDED) {
      this.player.seekTo(0, true);
      this.player.playVideo();
    } else if (state === PLAYING) {
      this.wanted = true;
      // El sonido también se puede cambiar desde los controles de YouTube, que no avisan.
      this.timer = setInterval(() => this.sound.set(!this.player.isMuted()), 1000);
    } else if (state === PAUSED && this.visible) {
      this.wanted = false;
    }
  }

  private fail() {
    this.ready.set(false);
    this.failed.set(true);
    this.drop();
  }

  private drop() {
    clearInterval(this.timer);
    this.player?.destroy();
    this.player = undefined;
    this.host().nativeElement.replaceChildren();
  }
}
