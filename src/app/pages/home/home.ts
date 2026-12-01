import { Component } from '@angular/core';
import { Profile } from '../../components/profile/profile';
import { FriendsList } from '../../components/friends-list/friends-list';

@Component({
  selector: 'app-home',
  imports: [Profile, FriendsList],
  templateUrl: './home.html',
  styleUrl: './home.css',
})
export class Home {}
