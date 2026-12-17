import { Pipe, PipeTransform } from '@angular/core';
import { Categorie, Evenement } from '../modeles/evenement';

@Pipe({ name: 'filtreEvenements' })
export class FiltreEvenementsPipe implements PipeTransform {
  transform(liste: readonly Evenement[], texte: string, categorie: Categorie | 'toutes') {
    const t = texte.trim().toLowerCase();
    return liste.filter(e =>
      (categorie === 'toutes' || e.categorie === categorie) &&
      (e.titre.toLowerCase().includes(t) || e.club.toLowerCase().includes(t)));
  }
}