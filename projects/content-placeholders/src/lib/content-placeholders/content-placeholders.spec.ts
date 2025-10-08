import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ContentPlaceholders } from './content-placeholders';

describe('ContentPlaceholders', () => {
  let component: ContentPlaceholders;
  let fixture: ComponentFixture<ContentPlaceholders>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ContentPlaceholders]
    })
    .compileComponents();

    fixture = TestBed.createComponent(ContentPlaceholders);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
