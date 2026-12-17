import { Component, computed, inject, input } from '@angular/core';
import { DatePipe } from '@angular/common';
import { RouterLink } from '@angular/router';
import { Evenements } from '../../services/evenements';
import { Reservations } from '../../services/reservations';
import { EtatPlacesPipe } from '../../pipes/etat-places';

@Component({
  selector: 'app-detail',
  imports: [DatePipe, RouterLink, EtatPlacesPipe],
  templateUrl: './detail.html',
})
export class Detail {
  private readonly evenements = inject(Evenements);
  private readonly reservations = inject(Reservations);
  readonly id = input.required<string>();   // vient de l'URL
  readonly evenement = computed(() => this.evenements.trouver(Number(this.id())));
  readonly dejaInscrit = computed(() =>
    this.reservations.miennes().some(r => r.evenementId === Number(this.id())));
  readonly maintenant = new Date();
}