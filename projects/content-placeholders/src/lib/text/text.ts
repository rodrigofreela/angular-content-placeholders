import { Component, Input, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { PlaceholderService } from '../placeholder.service';

@Component({
  selector: 'lib-content-placeholders-text',
  standalone: true,
  imports: [CommonModule],
  template: `
    <div
      class="text"
      [class.rounded]="placeholderService.rounded"
      [class.centered]="placeholderService.centered"
    >
      <div
        class="line"
        *ngFor="let line of generateLines()"
        [class.animated]="placeholderService.animated"
        [style.width.%]="line.width"
      ></div>
    </div>
  `,
})
export class TextComponent implements OnInit {
  @Input() lines = 4;

  constructor(public placeholderService: PlaceholderService) {}

  ngOnInit() {}

  generateLines() {
    return Array(this.lines)
      .fill(0)
      .map((_, i) => ({ width: 100 - i * 10 })); // Larguras variadas para realismo
  }
}
