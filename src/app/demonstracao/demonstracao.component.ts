import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import {
  ContentPlaceholders,
  TextComponent,
  ImgComponent,
} from 'content-placeholders';

@Component({
  selector: 'app-demonstracao',
  standalone: true,
  imports: [CommonModule, ContentPlaceholders, TextComponent, ImgComponent],
  templateUrl: './demonstracao.component.html',
  styleUrls: ['./demonstracao.component.scss'],
})
export class DemonstracaoComponent implements OnInit {
  carregando = true;

  ngOnInit(): void {
    // Simula carregamento dinâmico após 2 segundos
    setTimeout(() => {
      this.carregando = false;
    }, 2000);
  }
}
