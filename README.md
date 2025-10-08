angular-content-placeholders

Biblioteca Angular para renderizar conteúdo falso enquanto os dados são buscados, proporcionando uma melhor UX e menor taxa de rejeição.
Falha ao carregar a imagemVer link

:cd: Instalação

via npm: npm install angular-content-placeholders --save
via yarn: yarn add angular-content-placeholders

:rocket: Uso
Importe os componentes standalone diretamente no seu módulo ou componente Angular. Não é necessário configurar um plugin global — a arquitetura standalone do Angular 20 torna isso plug-and-play.
Configuração Rápida em um Componente Standalone
typescriptimport { Component } from '@angular/core';
import { ContentPlaceholdersComponent } from 'angular-content-placeholders';
import { HeadingComponent } from 'angular-content-placeholders';
import { TextComponent } from 'angular-content-placeholders';
import { ImgComponent } from 'angular-content-placeholders';

@Component({
selector: 'app-example',
standalone: true,
imports: [ContentPlaceholdersComponent, HeadingComponent, TextComponent, ImgComponent],
template: `   <lib-content-placeholders *ngIf="isLoading" [animated]="true">
      <lib-content-placeholders-heading [img]="true"></lib-content-placeholders-heading>
      <lib-content-placeholders-text [lines]="3"></lib-content-placeholders-text>
    </lib-content-placeholders>
    <div *ngIf="!isLoading">
      <!-- Conteúdo real aqui -->
    </div>
`
})
export class ExampleComponent {
isLoading = true;
}

⚠️ A biblioteca inclui CSS para animações. Certifique-se de que o seu bundler (ex.: Angular CLI) incorpore os estilos — adicione "styles": ["node_modules/angular-content-placeholders/styles.css"] ao seu angular.json se necessário.

Exemplos:
html<lib-content-placeholders [animated]="true">
<lib-content-placeholders-heading [img]="true"></lib-content-placeholders-heading>
<lib-content-placeholders-text [lines]="3"></lib-content-placeholders-text>
</lib-content-placeholders>
Falha ao carregar a imagemVer link
html<lib-content-placeholders [rounded]="true" [centered]="true">
<lib-content-placeholders-img></lib-content-placeholders-img>
<lib-content-placeholders-heading></lib-content-placeholders-heading>
</lib-content-placeholders>
Falha ao carregar a imagemVer link
Exemplo de Alternância de Carregamento
Para carregamento dinâmico:
typescriptexport class DynamicComponent {
isLoading = true;

ngOnInit() {
setTimeout(() => this.isLoading = false, 2000); // Simula chamada de API
}
}
html<lib-content-placeholders *ngIf="isLoading">
<lib-content-placeholders-text [lines]="5"></lib-content-placeholders-text>
</lib-content-placeholders>
<ng-container *ngIf="!isLoading">

  <p>Dados reais carregados!</p>
</ng-container>
Componentes e Propriedades Disponíveis

Raiz <lib-content-placeholders>

@Input() animated: boolean (padrão: true) - Ativa a animação shimmer
@Input() rounded: boolean (padrão: false) - Adiciona raio de borda a todos os filhos
@Input() centered: boolean (padrão: false) - Centraliza o conteúdo

Essas entradas são propagadas para todos os componentes filhos para um estilo consistente.

<lib-content-placeholders-heading>

@Input() img: boolean (padrão: false) - Inclui uma imagem placeholder

<lib-content-placeholders-text>

@Input() lines: number (padrão: 4) - Número de linhas de texto a renderizar

<lib-content-placeholders-img>

Sem entradas específicas — herda do pai (tamanho via customização CSS)

Customização
Substitua estilos sobrescrevendo classes como .placeholder, .animated ou .line no seu CSS global. Para modo escuro, adicione consultas de mídia ao SCSS da biblioteca.

🔓 Licença
Consulte o arquivo LICENSE para direitos e limitações de licença (MIT).
