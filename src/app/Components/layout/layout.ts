import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { Header } from '../header/header';
import { Footer } from '../footer/footer';
import { Player } from '../player/player';

@Component({
  selector: 'app-layout',
  imports: [Header, Footer, Player, RouterOutlet],
  templateUrl: './layout.html',
})
export class Layout {
  skip(event: Event, main: HTMLElement) {
    event.preventDefault();
    main.focus();
  }
}
