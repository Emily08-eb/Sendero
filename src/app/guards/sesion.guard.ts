import { CanActivateFn, Router } from '@angular/router';
import { inject } from '@angular/core';

export const sesionGuard: CanActivateFn = () => {
  const router = inject(Router);
  const autenticado = sessionStorage.getItem('senderos-sesion') === 'activa';
  return autenticado ? true : router.createUrlTree(['/login']);
};
