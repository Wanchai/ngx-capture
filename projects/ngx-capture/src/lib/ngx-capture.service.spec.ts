import { TestBed } from '@angular/core/testing';

import { NgxCaptureService } from './ngx-capture.service';

describe('NgxCaptureService', () => {
  it('should be created', () => {
    const service = TestBed.inject(NgxCaptureService);
    expect(service).toBeTruthy();
  });
});
