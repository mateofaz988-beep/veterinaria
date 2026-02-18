import { ComponentFixture, TestBed } from '@angular/core/testing';
import { HomeComponent } from './home'; // Cambiado de 'Home' a 'HomeComponent'

describe('HomeComponent', () => {
  let component: HomeComponent;
  let fixture: ComponentFixture<HomeComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [HomeComponent] // Cambiado de 'Home' a 'HomeComponent'
    })
    .compileComponents();

    fixture = TestBed.createComponent(HomeComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});