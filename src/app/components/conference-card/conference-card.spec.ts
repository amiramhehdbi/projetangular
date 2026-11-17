import { ComponentFixture, TestBed } from '@angular/core/testing';
import { ConferenceCard } from './conference-card';

describe('ConferenceCard', () => {
  let component: ConferenceCard;
  let fixture: ComponentFixture<ConferenceCard>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ConferenceCard],
    }).compileComponents();

    fixture = TestBed.createComponent(ConferenceCard);
    component = fixture.componentInstance;
    component.conference = {
      id: 1,
      title: 'Angular 21 Conference',
      date: '2027-11-15',
      place: 'Tunis',
      maxParticipants: 30,
      nbParticipants: 5,
    };
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
