import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Conference } from '../../models/conference';
import { ConferenceCard } from '../conference-card/conference-card';

@Component({
  selector: 'app-conference-list',
  imports: [FormsModule, ConferenceCard],
  templateUrl: './conference-list.html',
  styleUrl: './conference-list.css',
})
export class ConferenceList {
  searchTitle: string = '';

  // La liste des conférences est définie dans la classe TypeScript "ConferenceList"
  conferenceList: Conference[] = [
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

  get filteredConferences(): Conference[] {
    if (!this.searchTitle.trim()) {
      return this.conferenceList;
    }
    const query = this.searchTitle.toLowerCase().trim();
    return this.conferenceList.filter((conference) =>
      conference.title.toLowerCase().includes(query)
    );
  }

  inscrire(conference: Conference): void {
    if (conference.nbParticipants < conference.maxParticipants) {
      conference.nbParticipants++;
    }
  }
}
