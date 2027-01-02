import { Routes } from '@angular/router';
import { Body } from './Components/body/body';
import { Bodymusic } from './Components/Vistas/bodymusic/bodymusic';
import { Bodynosotros } from './Components/Vistas/bodynosotros/bodynosotros';
import { Bodycontacto } from './Components/Vistas/bodycontacto/bodycontacto';
import { PaginaArtista } from './Components/Vistas/artista/artista';
import { ARTISTAS } from './data/artistas';

export const routes: Routes = [
  { path: '', component: Body, title: 'Deities' },
  { path: 'music', component: Bodymusic, title: 'Música | Deities' },
  { path: 'nosotros', component: Bodynosotros, title: 'Nosotros | Deities' },
  { path: 'contacto', component: Bodycontacto, title: 'Contacto | Deities' },
  // Una ruta por artista: al pasar de uno a otro la página se crea de nuevo, con sus animaciones.
  ...ARTISTAS.map((artista) => ({
    path: `artistas/${artista.slug}`,
    component: PaginaArtista,
    title: `${artista.nombre} | Deities`,
    data: { artista },
  })),
  { path: '**', redirectTo: '' },
];
