import { Injectable, signal } from '@angular/core';

@Injectable({ providedIn: 'root' })
export class MochilaService {
  readonly elementos = signal<string[]>(['Agua', 'Botiquín', 'Mapa']);
  agregar(elemento: string): void {
    const nombre = elemento.trim();
    if (nombre && !this.elementos().includes(nombre)) this.elementos.update((lista) => [...lista, nombre]);
  }
  quitar(elemento: string): void { this.elementos.update((lista) => lista.filter((item) => item !== elemento)); }
}
