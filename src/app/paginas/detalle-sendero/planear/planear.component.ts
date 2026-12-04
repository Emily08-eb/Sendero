import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { ConCambios } from '../../../guards/cambios.guard';

@Component({
  standalone: true,
  imports: [FormsModule],
  template: `<section class="panel"><h2>Planear caminata</h2><p>Registra una nota para organizar tu recorrido.</p><label>Fecha de la caminata<input type="date" [(ngModel)]="fecha" (ngModelChange)="modificado = true"></label><label>Nota<textarea rows="4" [(ngModel)]="nota" (ngModelChange)="modificado = true" placeholder="Ejemplo: llevar impermeable"></textarea></label><button class="boton" (click)="guardar()">Guardar plan</button><p>{{ mensaje }}</p></section>`
})
export class PlanearComponent implements ConCambios {
  fecha = '';
  nota = '';
  modificado = false;
  mensaje = '';
  tieneCambios(): boolean { return this.modificado; }
  guardar(): void { this.modificado = false; this.mensaje = 'Plan guardado durante esta sesión.'; }
}
