import { Component, input, output } from '@angular/core';
import { DatePipe } from '@angular/common';
import { Conference } from '../../models/conference';
import { PlacesRestantesPipe } from '../../pipes/places-restantes-pipe';

@Component({
  selector: 'app-conference-details',
  imports: [DatePipe, PlacesRestantesPipe],
  templateUrl: './conference-details.html',
  styleUrl: './conference-details.css',
})
export class ConferenceDetails {
  // ① Input Signal (du Père vers le Fils)
  conference = input<Conference | null>(null);

  // ② Output (du Fils vers le Père)
  inscrire = output<Conference>();

  sendInscription(): void {
    const conf = this.conference();
    if (conf && conf.nbParticipants < conf.maxParticipants) {
      this.inscrire.emit(conf);
    }
  }
}
