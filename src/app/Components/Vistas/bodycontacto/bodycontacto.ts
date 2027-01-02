import { Component, inject, input, signal } from '@angular/core';
import { Reveal } from '../../../Directives/reveal';
import { CONTACTO } from '../../../data/contacto';
import { TemaService } from '../../../Services/tema';

@Component({
  selector: 'app-bodycontacto',
  imports: [Reveal],
  templateUrl: './bodycontacto.html',
  styleUrl: './bodycontacto.css',
})
export class Bodycontacto {
  readonly tema = inject(TemaService);
  /** 1 cuando es una página propia, 2 cuando va dentro del inicio. */
  readonly heading = input<1 | 2>(1);
  readonly contacto = CONTACTO;
  readonly status = signal('');

  async copy() {
    try {
      await navigator.clipboard.writeText(this.contacto.correo);
      this.status.set('Correo copiado');
    } catch {
      this.status.set('No se pudo copiar. Mantén presionado el correo para copiarlo.');
    }
  }
}
