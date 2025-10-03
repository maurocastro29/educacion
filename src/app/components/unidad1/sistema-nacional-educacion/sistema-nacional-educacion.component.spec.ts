import { ComponentFixture, TestBed } from '@angular/core/testing';

import { SistemaNacionalEducacionComponent } from './sistema-nacional-educacion.component';

describe('SistemaNacionalEducacionComponent', () => {
  let component: SistemaNacionalEducacionComponent;
  let fixture: ComponentFixture<SistemaNacionalEducacionComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [SistemaNacionalEducacionComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(SistemaNacionalEducacionComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
