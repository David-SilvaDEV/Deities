import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { RouterTestingHarness } from '@angular/router/testing';
import { App } from './app';
import { routes } from './app.routes';
import { MusicComponent } from './Components/music/music';
import { TemaService } from './Services/tema';
import { PlayerService } from './Services/player';
import { LANZAMIENTO } from './data/lanzamiento';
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
    ['/', 'Música hecha a nuestra imagen y semejanza.'],
    ['/music', 'Música'],
    ['/nosotros', 'Nosotros'],
    ['/contacto', 'Contacto'],
    ['/artistas/dael-santos', 'Dael Santos'],
    ['/artistas/vimok', 'Vimok'],
  ]) {
    it(`muestra ${ruta} con un único h1`, async () => {
      const harness = await RouterTestingHarness.create(ruta);
      const titulos = harness.fixture.nativeElement.querySelectorAll('h1');
      expect(titulos.length).toBe(1);
      expect(titulos[0].textContent).toContain(titulo);
    });
  }

  it('la página de un artista solo pone en cola sus canciones', async () => {
    const harness = await RouterTestingHarness.create('/artistas/dael-santos');
    harness.fixture.nativeElement.querySelector('.actions button').click();
    const player = TestBed.inject(PlayerService);
    expect(player.current()?.artist).toContain('Dael Santos');
    expect(player.queue().every((t) => t.artist.includes('Dael Santos'))).toBe(true);
    expect(harness.fixture.nativeElement.querySelectorAll('app-music-card').length).toBe(player.queue().length);
    expect(harness.fixture.nativeElement.querySelector('.volver a').getAttribute('href')).toBe('/#artistas');
  });

  it('cada filtro de artista devuelve solo sus canciones', () => {
    const music = TestBed.createComponent(MusicComponent).componentInstance;
    expect(music.tracks().length).toBe(TRACKS.length);
    for (const name of music.filters.slice(1)) {
      music.filter.set(name);
      expect(music.tracks().length).toBeGreaterThan(0);
      expect(music.tracks().every((t) => t.artist.includes(name))).toBe(true);
    }
  });

  it('el inicio muestra el video del lanzamiento antes de Artistas', async () => {
    const harness = await RouterTestingHarness.create('/');
    const el: HTMLElement = harness.fixture.nativeElement;
    const seccion = el.querySelector('app-lanzamiento')!;
    expect(seccion.textContent).toContain(LANZAMIENTO.seccion);
    expect(seccion.nextElementSibling?.id).toBe('artistas');
  });

  it('elegir una canción abre el reproductor y cerrarlo lo quita', async () => {
    const fixture = TestBed.createComponent(App);
    const player = TestBed.inject(PlayerService);
    player.play(TRACKS[0]);
    await fixture.whenStable();
    const el: HTMLElement = fixture.nativeElement;
    expect(el.querySelector('app-player aside')?.textContent).toContain(TRACKS[0].name);
    el.querySelector<HTMLButtonElement>('[aria-label^="Siguiente canción"]')!.click();
    await fixture.whenStable();
    expect(el.querySelector('app-player aside')?.textContent).toContain(TRACKS[1].name);
    player.close();
    await fixture.whenStable();
    expect(el.querySelector('app-player aside')).toBeNull();
  });

  it('anterior y siguiente recorren la lista y dan la vuelta', () => {
    const player = TestBed.inject(PlayerService);
    const queue = TRACKS.filter((t) => t.artist.includes('Joyd'));
    player.play(queue[0], queue);
    player.previous();
    expect(player.current()).toBe(queue.at(-1));
    player.next();
    expect(player.current()).toBe(queue[0]);
    player.next();
    expect(player.current()).toBe(queue[1]);
  });

  it('el botón cambia entre modo oscuro y claro, con sus imágenes', async () => {
    const harness = await RouterTestingHarness.create('/');
    const tema = TestBed.inject(TemaService);
    const foto = () => harness.fixture.nativeElement.querySelector('.about img').getAttribute('src');
    expect(foto()).toContain('galeria.webp');
    await tema.cambiar(() => harness.detectChanges());
    expect(document.documentElement.dataset['modo']).toBe('claro');
    expect(foto()).toContain('galeria-claro.webp');
    // «modo» es del gestor, que comparte dominio con la web.
    expect(localStorage.getItem('deities-web-modo')).toBe('claro');
    expect(localStorage.getItem('modo')).toBeNull();
    await tema.cambiar(() => harness.detectChanges());
    expect(document.documentElement.dataset['modo']).toBe('oscuro');
    expect(foto()).toContain('galeria.webp');
  });
});
