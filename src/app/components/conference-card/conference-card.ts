import { Component, EventEmitter, Input, Output } from '@angular/core';
import { CommonModule, UpperCasePipe, DatePipe } from '@angular/common';
import { Conference } from '../../models/conference';
import { PlacesRestantesPipe } from '../../pipes/places-restantes-pipe';

@Component({
  selector: 'app-conference-card',
  imports: [CommonModule, UpperCasePipe, DatePipe, PlacesRestantesPipe],
  templateUrl: './conference-card.html',
  styleUrl: './conference-card.css',
})
export class ConferenceCard {
  @Input({ required: true }) conference!: Conference;
  @Output() register = new EventEmitter<Conference>();

  get placesRestantes(): number {
    return Math.max(0, this.conference.maxParticipants - this.conference.nbParticipants);
  }

  get buttonClass(): string {
    const places = this.placesRestantes;
    if (places === 0) {
      return 'btn-danger'; // Rouge
    } else if (places < 10) {
      return 'btn-warning'; // Orangé
    } else {
      return 'btn-success'; // Vert
    }
  }

  onRegister(): void {
    if (this.placesRestantes > 0) {
      this.register.emit(this.conference);
    }
  }
}
