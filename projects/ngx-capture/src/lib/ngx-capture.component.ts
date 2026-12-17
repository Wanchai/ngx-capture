import { Component, ElementRef, OnInit, inject, input, output, viewChild } from '@angular/core';
import { take, tap } from 'rxjs/operators';
import { CropDimensions, NgxCaptureService } from './ngx-capture.service';

type Point = {
  x: number;
  y: number;
};

@Component({
  selector: 'ngx-capture',
  template: `
    <ng-content></ng-content>
    <div class="overlay" #over>
      <div class="rectangle" #rect></div>
    </div>
  `,
  styleUrl: './ngx-capture.component.scss',
})
export class NgxCaptureComponent implements OnInit {
  private readonly captureService = inject(NgxCaptureService);

  readonly rectangle = viewChild.required<ElementRef<HTMLElement>>('rect');
  readonly overlay = viewChild.required<ElementRef<HTMLElement>>('over');

  readonly target = input<HTMLElement>();
  readonly resultImage = output<string>();

  rect: HTMLElement;
  captureZone: HTMLElement;

  isDrawing = false;

  mouseStart: Point = { x: 0, y: 0 };

  cropDimensions: CropDimensions = {
    x: 0,
    y: 0,
    width: 0,
    height: 0,
  };

  ngOnInit() {
    setTimeout(() => {
      this.rect = this.rectangle().nativeElement;
      this.captureZone = this.overlay().nativeElement;

      if (!this.captureZone) {
        console.warn('"captureZone" is not set');
        return;
      }

      this.captureZone.onmousedown = (e) => this.startCapture(e);
      this.captureZone.onmousemove = (e) => this.drawRect(e);
      this.captureZone.onmouseup = () => this.endCapture();
    }, 2000);
  }

  private startCapture(e: MouseEvent) {
    const mouse = this.setMousePosition(e, true);

    this.isDrawing = true;

    this.cropDimensions = {
      x: mouse.x,
      y: mouse.y,
      width: 0,
      height: 0,
    };

    this.captureZone.style.cursor = 'crosshair';
  }

  private drawRect(e: MouseEvent) {
    if (this.isDrawing) {
      const mouse = this.setMousePosition(e, false);

      this.cropDimensions = {
        x: mouse.x - this.mouseStart.x < 0 ? mouse.x : this.mouseStart.x,
        y: mouse.y - this.mouseStart.y < 0 ? mouse.y : this.mouseStart.y,
        width: Math.abs(mouse.x - this.mouseStart.x),
        height: Math.abs(mouse.y - this.mouseStart.y),
      };
      this.setRectangle();
    }
  }

  private setMousePosition(e: MouseEvent, isStart = false): Point {
    const mouse: Point = { x: e.clientX, y: e.clientY };

    if (isStart) {
      this.mouseStart.x = mouse.x;
      this.mouseStart.y = mouse.y;
    }

    return mouse;
  }

  private endCapture() {
    this.captureZone.style.cursor = 'default';
    this.isDrawing = false;

    this.captureService
      .getImage(this.target(), false, {
        ...this.cropDimensions,
        x: this.cropDimensions.x + window.scrollX,
        y: this.cropDimensions.y + window.scrollY,
      })
      .pipe(
        take(1),
        tap((img) => {
          this.resultImage.emit(img);
        }),
      )
      .subscribe();

    this.cropDimensions = {
      x: 0,
      y: 0,
      width: 0,
      height: 0,
    };
    this.setRectangle();
  }

  private setRectangle() {
    this.rect.style.left = this.cropDimensions.x + 'px';
    this.rect.style.top = this.cropDimensions.y + 'px';
    this.rect.style.width = this.cropDimensions.width + 'px';
    this.rect.style.height = this.cropDimensions.height + 'px';
  }
}
