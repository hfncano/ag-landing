import { ComponentFixture, TestBed } from '@angular/core/testing';

import { CarouselHero } from './carousel-hero';

describe('CarouselHero', () => {
  let component: CarouselHero;
  let fixture: ComponentFixture<CarouselHero>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [CarouselHero],
    }).compileComponents();

    fixture = TestBed.createComponent(CarouselHero);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
