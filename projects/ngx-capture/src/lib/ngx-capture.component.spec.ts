import { ComponentFixture, TestBed } from '@angular/core/testing';

import { NgxCaptureComponent } from './ngx-capture.component';

describe('NgxCaptureComponent', () => {
  let component: NgxCaptureComponent;
  let fixture: ComponentFixture<NgxCaptureComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [NgxCaptureComponent],
    }).compileComponents();

    fixture = TestBed.createComponent(NgxCaptureComponent);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
