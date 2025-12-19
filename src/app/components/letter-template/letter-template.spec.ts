import { ComponentFixture, TestBed } from '@angular/core/testing';

import { LetterTemplate } from './letter-template';

describe('LetterTemplate', () => {
  let component: LetterTemplate;
  let fixture: ComponentFixture<LetterTemplate>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [LetterTemplate]
    })
    .compileComponents();

    fixture = TestBed.createComponent(LetterTemplate);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
