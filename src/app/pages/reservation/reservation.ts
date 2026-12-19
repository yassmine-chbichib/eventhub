import { Component, OnInit, computed, inject, input, signal } from '@angular/core';
import { FormControl, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { RouterLink } from '@angular/router';
import { Evenements } from '../../services/evenements';
import { Reservations } from '../../services/reservations';
import { Session } from '../../services/session';
import { nomComplet } from '../../validateurs/nom-complet';
import { placesDisponibles } from '../../validateurs/places-disponibles';

@Component({ selector: 'app-reservation', imports: [ReactiveFormsModule, RouterLink], templateUrl: './reservation.html' })
export class Reservation implements OnInit {
  private readonly evenements = inject(Evenements);
  private readonly reservations = inject(Reservations);
  private readonly session = inject(Session);
  readonly id = input.required<string>();
  readonly evenement = computed(() => this.evenements.trouver(Number(this.id())));
  readonly confirme = signal(false);
  readonly dejaInscrit = computed(() =>
    this.reservations.miennes().some(r => r.evenementId === Number(this.id())));
  readonly maintenant = new Date();
  readonly form = new FormGroup({
    nom: new FormControl('', [Validators.required, nomComplet]),
    telephone: new FormControl('', { nonNullable: true, validators: [Validators.required, Validators.pattern(/^\d{8}$/)] }),
    places: new FormControl(1, { nonNullable: true, validators: [Validators.required, Validators.min(1), Validators.max(4)] }),
    reglement: new FormControl(false, [Validators.requiredTrue]),
  });

  ngOnInit() {
    this.form.patchValue({ nom: this.session.utilisateur()?.nom ?? '' });
    const e = this.evenement();
    if (e) this.form.controls.places.addValidators(placesDisponibles(e.capacite - e.placesReservees));
    this.form.controls.places.updateValueAndValidity();
  }
  envoyer() {
    if (this.form.invalid) { this.form.markAllAsTouched(); return; }
    const v = this.form.getRawValue();
    this.reservations.reserver(Number(this.id()), v.places, v.telephone);
    this.confirme.set(true);
  }
}