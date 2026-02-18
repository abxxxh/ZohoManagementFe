import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Newemployee } from './newemployee';

describe('Newemployee', () => {
  let component: Newemployee;
  let fixture: ComponentFixture<Newemployee>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Newemployee]
    })
    .compileComponents();

    fixture = TestBed.createComponent(Newemployee);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
