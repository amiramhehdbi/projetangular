import { Component } from '@angular/core';
import { CommonModule, DatePipe, UpperCasePipe } from '@angular/common';

export interface NotificationItem {
  id: number;
  title: string;
  message: string;
  date: Date | string;
  type: 'info' | 'success' | 'warning';
  read: boolean;
}

@Component({
  selector: 'app-notifications-page',
  imports: [CommonModule, DatePipe, UpperCasePipe],
  templateUrl: './notifications.html',
  styleUrl: './notifications.css',
})
export class NotificationsPage {
  filterType: 'all' | 'unread' | 'read' = 'all';

  notificationsList: NotificationItem[] = [
    {
      id: 1,
      title: 'Inscription confirmée',
      message: 'Votre inscription à la conférence "Signals Workshop" a bien été enregistrée.',
      date: new Date('2026-11-17T10:30:00'),
      type: 'success',
      read: false,
    },
    {
      id: 2,
      title: 'Nouvelle conférence',
      message: 'Une nouvelle conférence "Angular 21 Conference" est désormais disponible à Tunis.',
      date: new Date('2026-11-16T15:45:00'),
      type: 'info',
      read: false,
    },
    {
      id: 3,
      title: 'Places limitées',
      message: 'Attention, il ne reste plus que 6 places pour le workshop "Signals".',
      date: new Date('2026-11-15T09:15:00'),
      type: 'warning',
      read: true,
    },
    {
      id: 4,
      title: 'Conférence complète',
      message: 'La conférence "Web Conference" à Sousse affiche désormais complet.',
      date: new Date('2026-11-14T18:00:00'),
      type: 'info',
      read: true,
    },
  ];

  get unreadCount(): number {
    return this.notificationsList.filter((notif) => !notif.read).length;
  }

  get filteredNotifications(): NotificationItem[] {
    if (this.filterType === 'unread') {
      return this.notificationsList.filter((notif) => !notif.read);
    }
    if (this.filterType === 'read') {
      return this.notificationsList.filter((notif) => notif.read);
    }
    return this.notificationsList;
  }

  setFilter(filter: 'all' | 'unread' | 'read'): void {
    this.filterType = filter;
  }

  markAsRead(id: number): void {
    const notif = this.notificationsList.find((item) => item.id === id);
    if (notif) {
      notif.read = true;
    }
  }

  markAllAsRead(): void {
    this.notificationsList.forEach((notif) => (notif.read = true));
  }

  deleteNotification(id: number): void {
    this.notificationsList = this.notificationsList.filter((item) => item.id !== id);
  }
}
