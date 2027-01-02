import { DOCUMENT, Injectable, computed, inject, signal } from '@angular/core';

export type Modo = 'oscuro' | 'claro';

const IMG = './assets/Media/Img/';
const IMAGENES = {
  estatuas: { oscuro: 'estatuas.webp', claro: 'modos/estatuas-claro.webp' },
  galeria: { oscuro: 'galeria.webp', claro: 'modos/galeria-claro.webp' },
  contacto: { oscuro: 'contacto.webp', claro: 'modos/contacto-claro.webp' },
  pie: { oscuro: 'footer/david.webp', claro: 'modos/david-claro.webp' },
};
/** Nombre propio (también en index.html): el gestor vive en el mismo dominio y ya guarda el suyo en «modo». */
const CLAVE = 'deities-web-modo';
const FONDO: Record<Modo, string> = { oscuro: '#050505', claro: '#fdfcfa' };

/** Oscuro: deidades urbanas. Claro: deidades del cielo. Los colores de cada uno están en styles.css. */
@Injectable({ providedIn: 'root' })
export class TemaService {
  private readonly document = inject(DOCUMENT);
  /** index.html ya puso el modo guardado antes de pintar la página. */
  readonly modo = signal<Modo>(this.document.documentElement.dataset['modo'] === 'claro' ? 'claro' : 'oscuro');
  readonly claro = computed(() => this.modo() === 'claro');
  readonly img = computed(() => {
    const modo = this.modo();
    return {
      estatuas: IMG + IMAGENES.estatuas[modo],
      galeria: IMG + IMAGENES.galeria[modo],
      contacto: IMG + IMAGENES.contacto[modo],
      pie: IMG + IMAGENES.pie[modo],
    };
  });

  /** Las imágenes del otro modo se piden antes de cambiar, para que no haya huecos. */
  async cambiar(aplicar: () => void) {
    const modo: Modo = this.claro() ? 'oscuro' : 'claro';
    const cargas = Object.values(IMAGENES).map((imagen) => {
      const img = new Image();
      img.src = IMG + imagen[modo];
      return img.decode?.().catch(() => undefined);
    });
    await Promise.race([Promise.all(cargas), new Promise((listo) => setTimeout(listo, 1500))]);

    const poner = () => {
      this.modo.set(modo);
      this.document.documentElement.dataset['modo'] = modo;
      this.document.querySelector('meta[name="theme-color"]')?.setAttribute('content', FONDO[modo]);
      this.document.querySelector('meta[name="color-scheme"]')?.setAttribute('content', modo === 'claro' ? 'only light' : 'dark');
      try {
        localStorage.setItem(CLAVE, modo);
      } catch {
        // Sin almacenamiento, el modo dura hasta cerrar la página.
      }
      aplicar();
    };
    if (this.document.startViewTransition && !matchMedia('(prefers-reduced-motion: reduce)').matches) {
      this.document.startViewTransition(poner);
    } else {
      poner();
    }
  }
}
