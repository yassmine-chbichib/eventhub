import { Component, computed, inject } from '@angular/core';
import { DatePipe } from '@angular/common';
import { Evenements } from '../../services/evenements';
import { Reservations } from '../../services/reservations';

@Component({ selector: 'app-mes-reservations', imports: [DatePipe], templateUrl: './mes-reservations.html' })
export class MesReservations {
  private readonly evenements = inject(Evenements);
  protected readonly reservations = inject(Reservations);
  readonly lignes = computed(() => this.reservations.miennes().map(r =>
    ({ ...r, evenement: this.evenements.trouver(r.evenementId) })));
}