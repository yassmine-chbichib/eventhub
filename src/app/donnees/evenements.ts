import { Categorie, Evenement } from '../modeles/evenement';

function ev(id: number, titre: string, categorie: Categorie, club: string,
  date: string, capacite: number, placesReservees: number, gratuit: boolean): Evenement {
  return { id, titre, categorie, club, capacite, placesReservees, gratuit,
    date: new Date(date), lieu: 'ISET Radès',
    description: `${titre}, organisé par le ${club}.` };
}

export const EVENEMENTS: Evenement[] = [
  ev(1, 'Initiation Arduino', 'atelier', 'Club Robotique', '2027-01-09T14:00', 20, 8, true),
  ev(2, 'Atelier Git', 'atelier', 'Club Informatique', '2027-01-16T10:00', 15, 15, true),   // complet
  ev(3, 'Créer sa startup', 'conference', 'Club Entrepreneuriat', '2027-01-20T15:00', 100, 40, true),
  ev(4, 'IA et métiers', 'conference', 'Club Informatique', '2027-02-03T14:00', 80, 79, true), // 1 place
  ev(5, 'Combat de robots', 'competition', 'Club Robotique', '2027-02-13T09:00', 30, 27, false),
  ev(6, 'Tournoi de football', 'competition', 'Club Sport', '2027-03-06T09:00', 60, 12, false),
  ev(7, 'Randonnée Zaghouan', 'sortie', 'Club Sport', '2027-03-20T07:00', 40, 10, false),
  ev(8, 'Visite technopole', 'sortie', 'Club Informatique', '2026-11-14T08:00', 25, 20, true), // passé
];