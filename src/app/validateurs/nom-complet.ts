import { AbstractControl, ValidationErrors } from '@angular/forms';
export function nomComplet(c: AbstractControl): ValidationErrors | null {
  return (c.value ?? '').trim().split(/\s+/).length >= 2 ? null : { nomComplet: true };
}
