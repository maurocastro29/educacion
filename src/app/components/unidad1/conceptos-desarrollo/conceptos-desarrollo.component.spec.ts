import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ConceptosDesarrolloComponent } from './conceptos-desarrollo.component';

describe('ConceptosDesarrolloComponent', () => {
  let component: ConceptosDesarrolloComponent;
  let fixture: ComponentFixture<ConceptosDesarrolloComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ConceptosDesarrolloComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(ConceptosDesarrolloComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
