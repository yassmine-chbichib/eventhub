import { inject } from '@angular/core';
import { CanActivateFn, Router } from '@angular/router';
import { Session } from '../services/session';
export const organisateurGuard: CanActivateFn = () =>
  inject(Session).role() === 'organisateur' ||
  inject(Router).createUrlTree(['/evenements']);