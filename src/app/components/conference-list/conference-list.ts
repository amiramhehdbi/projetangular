import { Component } from '@angular/core';
import { CommonModule, DatePipe, UpperCasePipe, NgClass } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Conference } from '../../models/conference';
import { PlacesRestantesPipe } from '../../pipes/places-restantes-pipe';
import { ConferenceDetails } from '../conference-details/conference-details';

@Component({
  selector: 'app-conference-list',
  imports: [
    CommonModule,
    FormsModule,
    DatePipe,
    UpperCasePipe,
    NgClass,
    PlacesRestantesPipe,
    ConferenceDetails, // Composant Fils importé dans le composant Père
  ],
  templateUrl: './conference-list.html',
  styleUrl: './conference-list.css',
})
export class ConferenceList {
  searchTitle: string = '';
  selectedConf: Conference | null = null;

  conferences: Conference[] = [
    {
      id: 1,
      title: 'Angular 21 Conference',
      description: 'Les nouveautés d’Angular 21 : signals, zoneless et contrôle de flux natif.',
      date: new Date(2027, 10, 15),
      place: 'Tunis',
      maxParticipants: 100,
      nbParticipants: 75,
    },
    {
      id: 2,
      title: 'Signals Workshop',
      description: 'Atelier pratique sur la gestion d’état réactive avec les signals.',
      date: new Date(2027, 10, 30),
      place: 'Ariana',
      maxParticipants: 30,
      nbParticipants: 24,
    },
    {
      id: 3,
      title: 'Web Conference',
      description: 'Panorama des technologies web modernes.',
      date: new Date(2027, 10, 20),
      place: 'Sousse',
      maxParticipants: 50,
      nbParticipants: 50,
    },
    {
      // Conférence passée : elle ne doit PAS apparaître (filtre « à venir »)
      id: 4,
      title: 'TypeScript Day',
      description: 'Édition 2025, déjà terminée.',
      date: new Date(2025, 4, 10),
      place: 'Monastir',
      maxParticipants: 80,
      nbParticipants: 80,
    },
  ];

  get filteredConferences(): Conference[] {
    const today = new Date();
    // Filtre des conférences à venir (date >= aujourd'hui)
    let list = this.conferences.filter((conf) => new Date(conf.date) >= today);

    // Filtrer par titre si une recherche est saisie
    if (this.searchTitle.trim()) {
      const query = this.searchTitle.toLowerCase().trim();
      list = list.filter((conf) =>
        conf.title.toLowerCase().includes(query)
      );
    }

    return list;
  }

  getPlacesRestantes(conf: Conference): number {
    return Math.max(0, conf.maxParticipants - conf.nbParticipants);
  }

  // Utilisation de ngClass en TS (retourne un objet de classes booléennes)
  getButtonClass(conf: Conference): { [key: string]: boolean } {
    const places = this.getPlacesRestantes(conf);
    return {
      'btn-available': places >= 10,
      'btn-low': places < 10 && places > 0,
      'btn-full': places === 0,
    };
  }

  // Sélection pour afficher le composant Fils (ConferenceDetails)
  selectConference(conf: Conference): void {
    this.selectedConf = conf;
  }

  // Méthode appelée lorsque le Fils émet son Output (équivalent à ShowData($event) sur le tableau)
  inscrire(conf: Conference): void {
    if (conf.nbParticipants < conf.maxParticipants) {
      conf.nbParticipants++;
    }
  }
}
