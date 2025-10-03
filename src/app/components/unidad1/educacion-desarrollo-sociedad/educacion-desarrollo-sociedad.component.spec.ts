import { ComponentFixture, TestBed } from '@angular/core/testing';

import { EducacionDesarrolloSociedadComponent } from './educacion-desarrollo-sociedad.component';

describe('EducacionDesarrolloSociedadComponent', () => {
  let component: EducacionDesarrolloSociedadComponent;
  let fixture: ComponentFixture<EducacionDesarrolloSociedadComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [EducacionDesarrolloSociedadComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(EducacionDesarrolloSociedadComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
