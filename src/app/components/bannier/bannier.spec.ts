import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Bannier } from './bannier';

describe('Bannier', () => {
  let component: Bannier;
  let fixture: ComponentFixture<Bannier>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Bannier]
    })
    .compileComponents();

    fixture = TestBed.createComponent(Bannier);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
