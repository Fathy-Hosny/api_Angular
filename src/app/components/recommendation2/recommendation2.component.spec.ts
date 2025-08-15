import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Recommendation2Component } from './recommendation2.component';

describe('Recommendation2Component', () => {
  let component: Recommendation2Component;
  let fixture: ComponentFixture<Recommendation2Component>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Recommendation2Component]
    })
    .compileComponents();

    fixture = TestBed.createComponent(Recommendation2Component);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
