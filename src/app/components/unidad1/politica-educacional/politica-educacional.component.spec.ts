import { ComponentFixture, TestBed } from '@angular/core/testing';

import { PoliticaEducacionalComponent } from './politica-educacional.component';

describe('PoliticaEducacionalComponent', () => {
  let component: PoliticaEducacionalComponent;
  let fixture: ComponentFixture<PoliticaEducacionalComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [PoliticaEducacionalComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(PoliticaEducacionalComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
