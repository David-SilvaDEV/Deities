import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { RouterTestingHarness } from '@angular/router/testing';
import { App } from './app';
import { routes } from './app.routes';
import { MusicComponent } from './Components/music/music';
import { PlayerService } from './Services/player';
import { TRACKS } from './data/tracks';

describe('Deities', () => {
  beforeEach(() => TestBed.configureTestingModule({ providers: [provideRouter(routes)] }));

  it('monta la aplicación con un solo encabezado y pie', async () => {
    const fixture = TestBed.createComponent(App);
    await fixture.whenStable();
    const el: HTMLElement = fixture.nativeElement;
    expect(el.querySelectorAll('header').length).toBe(1);
    expect(el.querySelectorAll('footer').length).toBe(1);
  });

  for (const [ruta, titulo] of [
    ['/', 'La identidad no se impone. Se revela.'],
    ['/music', 'Música'],
    ['/nosotros', 'Nosotros'],
    ['/contacto', 'Contacto'],
  ]) {
    it(`muestra ${ruta} con un único h1`, async () => {
      const harness = await RouterTestingHarness.create(ruta);
      const titulos = harness.fixture.nativeElement.querySelectorAll('h1');
      expect(titulos.length).toBe(1);
      expect(titulos[0].textContent).toContain(titulo);
    });
  }

  it('cada filtro de artista devuelve solo sus canciones', () => {
    const music = TestBed.createComponent(MusicComponent).componentInstance;
    expect(music.tracks().length).toBe(TRACKS.length);
    for (const name of music.filters.slice(1)) {
      music.filter.set(name);
      expect(music.tracks().length).toBeGreaterThan(0);
      expect(music.tracks().every((t) => t.artist.includes(name))).toBe(true);
    }
  });

  it('elegir una canción abre el reproductor y cerrarlo lo quita', async () => {
    const fixture = TestBed.createComponent(App);
    const player = TestBed.inject(PlayerService);
    player.play(TRACKS[0]);
    await fixture.whenStable();
    expect(fixture.nativeElement.querySelector('iframe').src).toContain(TRACKS[0].id);
    player.close();
    await fixture.whenStable();
    expect(fixture.nativeElement.querySelector('iframe')).toBeNull();
  });
});
