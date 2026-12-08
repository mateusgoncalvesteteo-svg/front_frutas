import { Routes } from '@angular/router';
import { ListaFrutas } from './frutas/lista-frutas/lista-frutas';
import { FormularioFruta } from './frutas/formulario-fruta/formulario-fruta';

export const routes: Routes = [
  { path: '', component: ListaFrutas },
  { path: 'frutas/nova', component: FormularioFruta },
  { path: 'frutas/:id/editar', component: FormularioFruta },
];