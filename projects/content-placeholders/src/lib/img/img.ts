import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { PlaceholderService } from '../placeholder.service';

@Component({
  selector: 'lib-content-placeholders-img',
  standalone: true,
  imports: [CommonModule],
  template: `
    <div
      class="img"
      [class.rounded]="placeholderService.rounded"
      [class.animated]="placeholderService.animated"
    ></div>
  `,
})
export class ImgComponent implements OnInit {
  constructor(public placeholderService: PlaceholderService) {}

  ngOnInit() {}
}
