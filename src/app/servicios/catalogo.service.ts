import { Injectable } from '@angular/core';
import { Observable, of } from 'rxjs';
import { Sendero } from '../modelos/sendero';
import { SENDEROS } from '../datos/senderos';

@Injectable({ providedIn: 'root' })
export class CatalogoService {
  obtenerTodos(): Observable<Sendero[]> { return of(SENDEROS); }
  obtenerPorId(id: string): Observable<Sendero | undefined> {
    return of(SENDEROS.find((sendero) => sendero.id === id));
  }
}
