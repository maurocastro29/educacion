import { ComponentFixture, TestBed } from '@angular/core/testing';

import { PoliticasSocialesComponent } from './politicas-sociales.component';

describe('PoliticasSocialesComponent', () => {
  let component: PoliticasSocialesComponent;
  let fixture: ComponentFixture<PoliticasSocialesComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [PoliticasSocialesComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(PoliticasSocialesComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
