import { Component, inject, input, signal } from '@angular/core';
import { FormControl, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import { Session } from '../../services/session';

@Component({ selector: 'app-connexion', imports: [ReactiveFormsModule], templateUrl: './connexion.html' })
export class Connexion {
  private readonly session = inject(Session);
  private readonly router = inject(Router);
  readonly retour = input('');
  readonly erreur = signal('');
  readonly form = new FormGroup({
    email: new FormControl('', { nonNullable: true, validators: [Validators.required, Validators.email] }),
    motDePasse: new FormControl('', { nonNullable: true, validators: [Validators.required] }),
  });

  envoyer() {
    if (this.form.invalid) { this.form.markAllAsTouched(); return; }
    const { email, motDePasse } = this.form.getRawValue();
    if (this.session.connecter(email, motDePasse)) {
      this.router.navigateByUrl(this.retour() || '/evenements');
    } else {
      this.erreur.set('Identifiants incorrects');
    }
  }
}