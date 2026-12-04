import { Routes, ActivatedRouteSnapshot } from '@angular/router';
import { inject } from '@angular/core';
import { sesionGuard } from './guards/sesion.guard';
import { cambiosGuard } from './guards/cambios.guard';
import { CatalogoService } from './servicios/catalogo.service';

export const routes: Routes = [
  { path: '', loadComponent: () => import('./paginas/inicio.component').then((m) => m.InicioComponent), title: 'Inicio | Senderos' },
  { path: 'senderos', loadComponent: () => import('./paginas/lista-senderos.component').then((m) => m.ListaSenderosComponent), title: 'Senderos' },
  {
    path: 'senderos/:id',
    loadComponent: () => import('./paginas/detalle-sendero/detalle-sendero.component').then((m) => m.DetalleSenderoComponent),
    resolve: { sendero: (route: ActivatedRouteSnapshot) => inject(CatalogoService).obtenerPorId(route.paramMap.get('id') ?? '') },
    children: [
      { path: '', pathMatch: 'full', redirectTo: 'resumen' },
      { path: 'resumen', loadComponent: () => import('./paginas/detalle-sendero/resumen/resumen.component').then((m) => m.ResumenComponent) },
      { path: 'opiniones', loadComponent: () => import('./paginas/detalle-sendero/opiniones/opiniones.component').then((m) => m.OpinionesComponent) },
      { path: 'planear', loadComponent: () => import('./paginas/detalle-sendero/planear/planear.component').then((m) => m.PlanearComponent), canDeactivate: [cambiosGuard] }
    ]
  },
  { path: 'favoritos', loadComponent: () => import('./paginas/favoritos.component').then((m) => m.FavoritosComponent), title: 'Favoritos' },
  { path: 'login', loadComponent: () => import('./paginas/login.component').then((m) => m.LoginComponent), title: 'Ingresar' },
  { path: 'admin', canActivate: [sesionGuard], loadChildren: () => import('./paginas/admin/admin.routes').then((m) => m.ADMIN_ROUTES) },
  { path: 'inicio', redirectTo: '', pathMatch: 'full' },
  { path: '**', loadComponent: () => import('./paginas/no-encontrada.component').then((m) => m.NoEncontradaComponent), title: 'Página no encontrada' }
];