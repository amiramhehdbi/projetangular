import { Component } from '@angular/core';

@Component({
  selector: 'app-notifications',
  imports: [],
  templateUrl: './notifications.html',
  styleUrl: './notifications.css',
})
export class Notifications {
  showNotifications: boolean = false;

  notificationsList: string[] = [
    'Votre inscription à la conférence "Signals Workshop" a bien été enregistrée.',
    'Nouvelle conférence ajoutée : "Angular 21 Conference".',
  ];

  toggleNotifications(): void {
    this.showNotifications = !this.showNotifications;
  }
}
