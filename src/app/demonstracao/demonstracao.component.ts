import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import {
  ContentPlaceholders,
  HeadingComponent,
  TextComponent,
  ImgComponent,
} from 'content-placeholders';

@Component({
  selector: 'app-demonstracao',
  standalone: true,
  imports: [
    CommonModule,
    ContentPlaceholders,
    HeadingComponent,
    TextComponent,
    ImgComponent,
  ],
  templateUrl: './demonstracao.component.html',
  styleUrls: ['./demonstracao.component.scss'],
})
export class DemonstracaoComponent implements OnInit {
  carregandoCards = true;
  carregandoPerfil = true;
  carregandoPosts = true;

  ngOnInit(): void {
    // Simula carregamento para cada exemplo
    setTimeout(() => (this.carregandoCards = false), 2000);
    setTimeout(() => (this.carregandoPerfil = false), 1500);
    setTimeout(() => (this.carregandoPosts = false), 2500);
  }
}
