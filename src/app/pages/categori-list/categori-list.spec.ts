import { ComponentFixture, TestBed } from '@angular/core/testing';

import { CategoriList } from './categori-list';

describe('CategoriList', () => {
  let component: CategoriList;
  let fixture: ComponentFixture<CategoriList>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [CategoriList]
    })
    .compileComponents();

    fixture = TestBed.createComponent(CategoriList);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
