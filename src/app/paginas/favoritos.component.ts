import { Component, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { CommonModule } from '@angular/common';
import { FavoritosService } from '../servicios/favoritos.service';
import { CatalogoService } from '../servicios/catalogo.service';

@Component({
  standalone: true,
  imports: [CommonModule, RouterLink],
  template: `<section class="encabezado-pagina"><p class="etiqueta">TU LISTA</p><h1>Senderos favoritos</h1></section>
    @if (lista.length) { <div class="lista-favoritos">@for (sendero of lista; track sendero.id) { <article class="panel"><h2>{{ sendero.nombre }}</h2><p>{{ sendero.region }} · {{ sendero.distanciaKm }} km</p><a [routerLink]="['/senderos', sendero.id]">Ver sendero</a> <button class="boton-secundario" (click)="favoritos.alternar(sendero.id)">Quitar</button></article> }</div> }
    @else { <section class="panel"><p>Aún no tienes senderos favoritos.</p><a class="boton" routerLink="/senderos">Buscar senderos</a></section> }`
})
export class FavoritosComponent {
  readonly favoritos = inject(FavoritosService);
  private readonly catalogo = inject(CatalogoService);
  get lista() { let resultado: any[] = []; this.catalogo.obtenerTodos().subscribe((items) => resultado = items.filter((item) => this.favoritos.esFavorito(item.id))); return resultado; }
}
