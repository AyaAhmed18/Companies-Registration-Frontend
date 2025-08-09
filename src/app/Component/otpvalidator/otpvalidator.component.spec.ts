import { ComponentFixture, TestBed } from '@angular/core/testing';

import { OTPvalidatorComponent } from './otpvalidator.component';

describe('OTPvalidatorComponent', () => {
  let component: OTPvalidatorComponent;
  let fixture: ComponentFixture<OTPvalidatorComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [OTPvalidatorComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(OTPvalidatorComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
