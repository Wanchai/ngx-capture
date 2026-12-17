import { Component, ElementRef, OnInit, VERSION, inject, signal, viewChild } from '@angular/core';
import { NgxCaptureComponent, NgxCaptureService } from 'ngx-capture';
import { tap } from 'rxjs/operators';

@Component({
  selector: 'app-root',
  templateUrl: 'app.component.html',
  imports: [NgxCaptureComponent],
  host: {
    '(document:keydown.escape)': 'cropping.set(false)',
  },
})
export class AppComponent implements OnInit {
  private readonly captureService = inject(NgxCaptureService);

  readonly title = 'ngx-capture demo';
  readonly version = VERSION.full;
  readonly img = signal('');
  readonly cropping = signal(false);

  readonly screen = viewChild.required<ElementRef<HTMLElement>>('screen');

  ngOnInit(): void {
    setTimeout(() => {
      this.captureService
        .getImage(this.screen().nativeElement, false, {
          x: 50,
          y: 300,
          width: 50,
          height: 50,
        })
        .pipe(tap((img) => this.img.set(img)))
        .subscribe();
    }, 1000);
  }

  saveImage(img: string) {
    // Selections of 10px or less emit null: stay in crop mode so the user can retry.
    if (!img) {
      return;
    }
    this.img.set(img);
    this.cropping.set(false);
  }

  fullCap() {
    this.captureService
      .getImage(this.screen().nativeElement, true)
      .pipe(tap((img) => this.img.set(img)))
      .subscribe();
  }

  fullCapWithDownload(zone: HTMLElement) {
    this.captureService
      .getImage(zone, true)
      .pipe(
        tap((img) => this.captureService.downloadImage(img)),
        tap((img) => this.img.set(img)),
      )
      .subscribe();
  }
}
