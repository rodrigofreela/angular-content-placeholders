import { Component } from '@angular/core';
import { DemonstracaoComponent } from './demonstracao/demonstracao.component';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [DemonstracaoComponent],
  template: `<app-demonstracao></app-demonstracao> `,
})
export class AppComponent {}
