import { ComponentFixture, TestBed } from '@angular/core/testing';

import { OneBook } from './one-book';

describe('OneBook', () => {
  let component: OneBook;
  let fixture: ComponentFixture<OneBook>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [OneBook]
    })
    .compileComponents();

    fixture = TestBed.createComponent(OneBook);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
