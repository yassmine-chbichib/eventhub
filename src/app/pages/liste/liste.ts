import { Component, inject, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { CarteEvenement } from '../../composants/carte-evenement/carte-evenement';
import { FiltreEvenementsPipe } from '../../pipes/filtre-evenements';
import { TriEvenementsPipe } from '../../pipes/tri-evenements';
import { Categorie } from '../../modeles/evenement';
import { Evenements } from '../../services/evenements';

@Component({
  selector: 'app-liste',
  imports: [FormsModule, CarteEvenement, FiltreEvenementsPipe, TriEvenementsPipe],
  templateUrl: './liste.html',
  styleUrl: './liste.css',
})
export class Liste {
  protected readonly service = inject(Evenements);
  protected readonly recherche = signal('');
  protected readonly categorie = signal<Categorie | 'toutes'>('toutes');
  protected readonly tri = signal('date-asc');
  protected readonly favoris = signal<number[]>([]);

  ajouterFavori(id: number) {
    this.favoris.update(f => f.includes(id) ? f : [...f, id]);
  }
}