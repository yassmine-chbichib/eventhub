import { Component, inject } from '@angular/core';
import { FormControl, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import { Categorie } from '../../modeles/evenement';
import { Evenements } from '../../services/evenements';
import { dateFuture } from '../../validateurs/date-future';

const texte = (...validators: any[]) => new FormControl('', { nonNullable: true, validators });

@Component({ selector: 'app-nouvel-evenement', imports: [ReactiveFormsModule], templateUrl: './nouvel-evenement.html' })
export class NouvelEvenement {
  private readonly evenements = inject(Evenements);
  private readonly router = inject(Router);
  readonly form = new FormGroup({
    titre: texte(Validators.required, Validators.minLength(5), Validators.maxLength(60)),
    description: texte(Validators.required, Validators.minLength(20)),
    categorie: new FormControl<Categorie>('atelier', { nonNullable: true, validators: [Validators.required] }),
    club: texte(Validators.required),
    lieu: texte(Validators.required),
    date: texte(Validators.required, dateFuture),
    capacite: new FormControl(5, { nonNullable: true, validators: [Validators.required, Validators.min(5), Validators.pattern(/^\d+$/)] }),
    gratuit: new FormControl(true, { nonNullable: true }),
  });

  publier() {
    if (this.form.invalid) return;
    const v = this.form.getRawValue();
    const id = this.evenements.ajouter({ ...v, date: new Date(v.date) });
    this.router.navigate(['/evenements', id]);
  }
}