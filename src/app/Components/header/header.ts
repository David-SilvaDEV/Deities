import { ApplicationRef, Component, ElementRef, inject, signal, viewChild } from '@angular/core';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { NavigationEnd, Router, RouterLink, RouterLinkActive } from '@angular/router';
import { TemaService } from '../../Services/tema';

@Component({
  selector: 'app-header',
  imports: [RouterLink, RouterLinkActive],
  templateUrl: './header.html',
  styleUrl: './header.css',
  host: {
    '(document:keydown.escape)': 'close(true)',
    '(window:resize)': 'close()',
  },
})
export class Header {
  readonly open = signal(false);
  readonly tema = inject(TemaService);
  private readonly app = inject(ApplicationRef);
  private readonly toggleButton = viewChild.required<ElementRef<HTMLButtonElement>>('toggle');

  constructor() {
    inject(Router)
      .events.pipe(takeUntilDestroyed())
      .subscribe((event) => {
        if (event instanceof NavigationEnd) this.close();
      });
  }

  cambiarModo() {
    void this.tema.cambiar(() => this.app.tick());
  }

  close(returnFocus = false) {
    if (!this.open()) return;
    this.open.set(false);
    if (returnFocus) this.toggleButton().nativeElement.focus();
  }
}
