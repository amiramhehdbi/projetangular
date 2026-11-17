import { Injectable } from '@angular/core';
import { Conference } from '../models/conference';

@Injectable({
  providedIn: 'root',
})
export class ConferenceService {
  private conferences: Conference[] = [
    {
      id: 1,
      title: 'Angular 21 Conference',
      description: 'Découvrez les nouveautés majeures d’Angular 21, les Signals avancés et les performances optimales.',
      date: '2027-11-15',
      place: 'Tunis',
      maxParticipants: 30,
      nbParticipants: 5, // 25 places restantes -> bouton vert
    },
    {
      id: 2,
      title: 'Signals Workshop',
      description: 'Atelier pratique sur la programmation réactive moderne avec les Signals et composants standalone.',
      date: '2027-11-30',
      place: 'Ariana',
      maxParticipants: 20,
      nbParticipants: 14, // 6 places restantes (< 10) -> bouton orangé
    },
    {
      id: 3,
      title: 'Web Conference',
      description: 'Rencontre annuelle sur les tendances du web, architectures frontend et écosystème JavaScript.',
      date: '2027-11-20',
      place: 'Sousse',
      maxParticipants: 15,
      nbParticipants: 15, // 0 place restante -> bouton rouge
    },
  ];

  getConferences(): Conference[] {
    return this.conferences;
  }

  register(conferenceId: number): boolean {
    const conf = this.conferences.find((c) => c.id === conferenceId);
    if (conf && conf.nbParticipants < conf.maxParticipants) {
      conf.nbParticipants++;
      return true;
    }
    return false;
  }
}
