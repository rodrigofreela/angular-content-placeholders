import {
  Component,
  Input,
  OnInit,
  OnChanges,
  SimpleChanges,
} from '@angular/core';
import { CommonModule } from '@angular/common';
import { PlaceholderService } from '../placeholder.service';

@Component({
  selector: 'lib-content-placeholders',
  standalone: true,
  imports: [CommonModule],
  styleUrls: ['./content-placeholders.scss'],
  template: `<ng-content></ng-content>`,
})
export class ContentPlaceholders implements OnInit, OnChanges {
  @Input() animated = true;
  @Input() rounded = false;
  @Input() centered = false;

  constructor(private placeholderService: PlaceholderService) {}

  ngOnInit() {
    this.updateService();
  }

  ngOnChanges(changes: SimpleChanges) {
    if (changes['animated'] || changes['rounded'] || changes['centered']) {
      this.updateService();
    }
  }

  private updateService() {
    this.placeholderService.animated = this.animated;
    this.placeholderService.rounded = this.rounded;
    this.placeholderService.centered = this.centered;
  }
}
