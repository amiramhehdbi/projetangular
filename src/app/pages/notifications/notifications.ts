import { Component } from '@angular/core';

@Component({
  selector: 'app-notifications-page',
  imports: [],
  templateUrl: './notifications.html',
  styleUrl: './notifications.css',
})
export class NotificationsPage {
  notifications = [
    'Une nouvelle conférence est disponible.',
    'Sami vous a envoyé une invitation.',
  ];
}
