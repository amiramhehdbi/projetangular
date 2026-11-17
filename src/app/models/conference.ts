export interface Conference {
  id: number;
  title: string;
  description?: string;
  date: string | Date;
  place: string;
  maxParticipants: number;
  nbParticipants: number;
}
