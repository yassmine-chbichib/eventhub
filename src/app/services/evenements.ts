import { Injectable, signal } from '@angular/core';
import { EVENEMENTS } from '../donnees/evenements';
import { Evenement } from '../modeles/evenement';

@Injectable({ providedIn: 'root' })   // une seule instance pour toute l'application
export class Evenements {
  private readonly _liste = signal<Evenement[]>(EVENEMENTS);
  readonly liste = this._liste.asReadonly();

  trouver(id: number) {
    return this.liste().find(e => e.id === id);
  }
  ajouter(donnees: Omit<Evenement, 'id' | 'placesReservees'>): number {
    const id = Math.max(0, ...this.liste().map(e => e.id)) + 1;
    this._liste.update(l => [...l, { ...donnees, id, placesReservees: 0 }]); // copie, pas de push
    return id;
  }
  modifierPlaces(id: number, delta: number) {
    this._liste.update(l => l.map(e =>
      e.id === id ? { ...e, placesReservees: e.placesReservees + delta } : e));
  }
}