import { Injectable, signal } from '@angular/core';

@Injectable({ providedIn: 'root' })
export class FavoritosService {
  readonly ids = signal<string[]>([]);
  esFavorito(id: string): boolean { return this.ids().includes(id); }
  alternar(id: string): void {
    this.ids.update((actuales) => actuales.includes(id)
      ? actuales.filter((favorito) => favorito !== id)
      : [...actuales, id]);
  }
}
