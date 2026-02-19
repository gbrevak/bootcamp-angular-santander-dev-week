import { ComponentFixture, TestBed } from '@angular/core/testing';

import { CarouselItems } from './carousel-items';

describe('CarouselItems', () => {
  let component: CarouselItems;
  let fixture: ComponentFixture<CarouselItems>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [CarouselItems]
    })
    .compileComponents();

    fixture = TestBed.createComponent(CarouselItems);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
