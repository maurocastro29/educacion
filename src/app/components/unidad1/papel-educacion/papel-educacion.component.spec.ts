import { ComponentFixture, TestBed } from '@angular/core/testing';

import { PapelEducacionComponent } from './papel-educacion.component';

describe('PapelEducacionComponent', () => {
  let component: PapelEducacionComponent;
  let fixture: ComponentFixture<PapelEducacionComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [PapelEducacionComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(PapelEducacionComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
