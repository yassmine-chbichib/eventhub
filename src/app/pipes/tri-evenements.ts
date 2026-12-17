import { Pipe, PipeTransform } from '@angular/core';
import { Evenement } from '../modeles/evenement';

@Pipe({ name: 'triEvenements' })
export class TriEvenementsPipe implements PipeTransform {
  transform(liste: readonly Evenement[], tri: string) {
    const places = (e: Evenement) => e.capacite - e.placesReservees;
    return [...liste].sort((a, b) => {      // [...] = copie avant de trier
      if (tri === 'places') return places(b) - places(a);
      const ecart = a.date.getTime() - b.date.getTime();
      return tri === 'date-desc' ? -ecart : ecart;
    });
  }
}