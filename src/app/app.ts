import { Component } from '@angular/core';
import {
  ContentPlaceholders,
  HeadingComponent,
  TextComponent,
  ImgComponent,
} from 'content-placeholders';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [ContentPlaceholders, HeadingComponent, TextComponent, ImgComponent],
  template: `
    <lib-content-placeholders [animated]="true" [rounded]="true">
      <lib-content-placeholders-heading
        [img]="true"
      ></lib-content-placeholders-heading>
      <lib-content-placeholders-text
        [lines]="3"
      ></lib-content-placeholders-text>
      <lib-content-placeholders-img></lib-content-placeholders-img>
    </lib-content-placeholders>
  `,
})
export class AppComponent {}
