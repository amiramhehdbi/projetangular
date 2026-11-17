import { Routes } from '@angular/router';
import { Home } from './pages/home/home';
import { NotificationsPage } from './pages/notifications/notifications';

export const routes: Routes = [
  { path: '', component: Home },
  { path: 'notifications', component: NotificationsPage },
  { path: '**', redirectTo: '' },
];
