import { Pipe, PipeTransform } from '@angular/core';
import { Conference } from '../models/conference';

@Pipe({
  name: 'placesRestantes',
})
export class PlacesRestantesPipe implements PipeTransform {
  transform(conferenceOrMax: Conference | number | null | undefined, nbParticipants?: number): number {
    if (!conferenceOrMax && conferenceOrMax !== 0) {
      return 0;
    }

    if (typeof conferenceOrMax === 'object') {
      const max = conferenceOrMax.maxParticipants ?? 0;
      const current = conferenceOrMax.nbParticipants ?? 0;
      return Math.max(0, max - current);
    }

    if (typeof conferenceOrMax === 'number') {
      const current = nbParticipants ?? 0;
      return Math.max(0, conferenceOrMax - current);
    }

    return 0;
  }
}
