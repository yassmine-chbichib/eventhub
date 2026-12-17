import { Injectable, computed, inject, signal } from '@angular/core';
import { Reservation } from '../modeles/reservation';
import { Evenements } from './evenements';
import { Session } from './session';

@Injectable({ providedIn: 'root' })
export class Reservations {
  private readonly evenements = inject(Evenements);
  private readonly session = inject(Session);
  private readonly _liste = signal<Reservation[]>([]);

  // seulement les réservations de l'utilisateur connecté
  readonly miennes = computed(() =>
    this._liste().filter(r => r.email === this.session.utilisateur()?.email));

  reserver(evenementId: number, nbPlaces: number, telephone: string) {
    const email = this.session.utilisateur()?.email;
    if (!email) return;
    this._liste.update(l => [...l, { id: Date.now(), evenementId, email,
      nbPlaces, telephone, dateReservation: new Date() }]);
    this.evenements.modifierPlaces(evenementId, nbPlaces);
  }
  annuler(id: number) {
    const r = this.miennes().find(x => x.id === id);
    if (!r) return;
    this._liste.update(l => l.filter(x => x.id !== id));
    this.evenements.modifierPlaces(r.evenementId, -r.nbPlaces);
  }
}