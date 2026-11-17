import { Component, signal } from '@angular/core';

import { Header } from './components/header/header';
import { Navbar } from './components/navbar/navbar';
import { Profile } from './components/profile/profile';
import { FriendsList } from './components/friends-list/friends-list';
import { Notifications } from './components/notifications/notifications';
import { ConferenceList } from './components/conference-list/conference-list';
import { Footer } from './components/footer/footer';
import { NotificationsPage } from './pages/notifications/notifications';

@Component({
  selector: 'app-root',
  imports: [
    Header,
    Navbar,
    Profile,
    FriendsList,
    Notifications,
    ConferenceList,
    Footer,
    NotificationsPage,
  ],
  templateUrl: './app.html',
  styleUrl: './app.css',
})
export class App {
  protected readonly title = signal('conferencia');
  activeItem: string = 'Accueil';

  onNavItemChange(item: string): void {
    this.activeItem = item;
  }
}
