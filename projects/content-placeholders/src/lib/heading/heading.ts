import { Component, Input, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ImgComponent } from '../img/img';
import { PlaceholderService } from '../placeholder.service';

@Component({
  selector: 'lib-content-placeholders-heading',
  standalone: true,
  imports: [CommonModule, ImgComponent],
  template: `
    <div
      class="heading"
      [class.rounded]="placeholderService.rounded"
      [class.centered]="placeholderService.centered"
    >
      <lib-content-placeholders-img
        *ngIf="img"
        [class.animated]="placeholderService.animated"
      ></lib-content-placeholders-img>
      <div class="heading-lines">
        <div
          class="line"
          *ngFor="let line of lines"
          [class.animated]="placeholderService.animated"
        ></div>
      </div>
    </div>
  `,
})
export class HeadingComponent implements OnInit {
  @Input() img = false;
  lines = [1, 2]; // Duas linhas padrão

  constructor(public placeholderService: PlaceholderService) {}

  ngOnInit() {}
}
