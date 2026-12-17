import { Injectable, computed, signal } from '@angular/core';
import { Utilisateur } from '../modeles/utilisateur';

const COMPTES: (Utilisateur & { motDePasse: string })[] = [
  { email: 'etudiant@iset.tn', motDePasse: 'etudiant123', nom: 'Sami Étudiant', role: 'etudiant' },
  { email: 'club@iset.tn', motDePasse: 'club123', nom: 'Club Robotique', role: 'organisateur' },
];

@Injectable({ providedIn: 'root' })
export class Session {
  private readonly _utilisateur = signal<Utilisateur | null>(null);
  readonly utilisateur = this._utilisateur.asReadonly();
  readonly connecte = computed(() => this.utilisateur() !== null);
  readonly role = computed(() => this.utilisateur()?.role ?? null);

  connecter(email: string, motDePasse: string): boolean {
    const c = COMPTES.find(x => x.email === email && x.motDePasse === motDePasse);
    if (!c) return false;
    this._utilisateur.set({ email: c.email, nom: c.nom, role: c.role });
    return true;
  }
  deconnecter() { this._utilisateur.set(null); }
}