import { ComponentFixture, TestBed } from '@angular/core/testing';

import { SalesandbillComponent } from './salesandbill.component';

describe('SalesandbillComponent', () => {
  let component: SalesandbillComponent;
  let fixture: ComponentFixture<SalesandbillComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [SalesandbillComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(SalesandbillComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
