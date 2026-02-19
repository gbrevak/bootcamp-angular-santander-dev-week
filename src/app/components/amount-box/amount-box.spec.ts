import { ComponentFixture, TestBed } from '@angular/core/testing';

import { AmountBox } from './amount-box';

describe('AmountBox', () => {
  let component: AmountBox;
  let fixture: ComponentFixture<AmountBox>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [AmountBox]
    })
    .compileComponents();

    fixture = TestBed.createComponent(AmountBox);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
