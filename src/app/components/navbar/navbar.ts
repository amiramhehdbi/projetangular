import { Component, EventEmitter, Input, Output } from '@angular/core';

@Component({
  selector: 'app-navbar',
  imports: [],
  templateUrl: './navbar.html',
  styleUrl: './navbar.css',
})
export class Navbar {
  @Input() activeItem: string = 'Accueil';
  @Output() itemChange = new EventEmitter<string>();

  navList: string[] = [
    'Accueil',
    'Profil',
    'Conférences',
    'Amis',
    'Notifications',
    'Admin',
  ];

  selectItem(item: string): void {
    this.activeItem = item;
    this.itemChange.emit(item);
  }
}
