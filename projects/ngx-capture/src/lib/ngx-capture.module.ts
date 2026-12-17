import { NgModule } from '@angular/core';
import { NgxCaptureComponent } from './ngx-capture.component';

/**
 * Kept for backward compatibility. `NgxCaptureComponent` is standalone and can be imported directly.
 */
@NgModule({
  imports: [NgxCaptureComponent],
  exports: [NgxCaptureComponent],
})
export class NgxCaptureModule {}
