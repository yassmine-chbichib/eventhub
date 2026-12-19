import { ValidatorFn } from '@angular/forms';
export function placesDisponibles(restantes: number): ValidatorFn {
  return c => c.value <= restantes ? null : { places: true };
}