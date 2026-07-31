import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Paysim } from './paysim';

describe('Paysim', () => {
  let component: Paysim;
  let fixture: ComponentFixture<Paysim>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Paysim]
    })
    .compileComponents();

    fixture = TestBed.createComponent(Paysim);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
