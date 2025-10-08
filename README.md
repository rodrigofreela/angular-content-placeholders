# ⚡ Angular Content Placeholders

![npm](https://img.shields.io/npm/v/angular-content-placeholders?style=for-the-badge)
![Angular](https://img.shields.io/badge/Angular-20-red?style=for-the-badge)

Biblioteca Angular para renderizar conteúdo **placeholder** enquanto os dados são carregados
melhorando a **UX** e reduzindo a **taxa de rejeição**.

> 💡 Ideal para skeleton screens, cards de carregamento e placeholders em componentes dinâmicos.

##### 📦 Instalação

```bash
# via npm
npm install angular-content-placeholders --save

# via yarn
yarn add angular-content-placeholders
```

##### 📦 Run & Build

```bash
# via npm
npm run build-gh-deploy

# via yarn
yarn run build-gh-deploy
```

##### 🚀 Uso

Importe os componentes standalone diretamente no seu módulo ou componente Angular.
Não é necessário configurar um módulo global — o Angular 20 já é plug-and-play.

> ⚙️ Configuração rápida em um componente standalone

```ts
import { Component } from "@angular/core";
import { ContentPlaceholdersComponent } from "angular-content-placeholders";
import { HeadingComponent } from "angular-content-placeholders";
import { TextComponent } from "angular-content-placeholders";
import { ImgComponent } from "angular-content-placeholders";

@Component({
  selector: "app-example",
  standalone: true,
  imports: [ContentPlaceholdersComponent, HeadingComponent, TextComponent, ImgComponent],
  template: `
    <lib-content-placeholders *ngIf="isLoading" [animated]="true">
      <lib-content-placeholders-heading [img]="true"></lib-content-placeholders-heading>
      <lib-content-placeholders-text [lines]="3"></lib-content-placeholders-text>
    </lib-content-placeholders>

    <div *ngIf="!isLoading">
      <!-- Conteúdo real aqui -->
    </div>
  `,
})
export class ExampleComponent {
  isLoading = true;
}
```

##### ⚠️ Importante:

A biblioteca inclui CSS para animações.
Certifique-se de que o bundler (ex.: Angular CLI) incorpore o estilo:

```json
"styles": ["node_modules/angular-content-placeholders/styles.css"]
```

##### 🧱 Exemplos

Placeholder com animação shimmer

```html
<lib-content-placeholders [animated]="true">
  <lib-content-placeholders-heading [img]="true"></lib-content-placeholders-heading>
  <lib-content-placeholders-text [lines]="3"></lib-content-placeholders-text>
</lib-content-placeholders>
```

CSS (opcional, para demo standalone):

```css
lib-content-placeholders {
  display: block;
  margin: 2rem auto;
  max-width: 400px;
}
```

Placeholder arredondado e centralizado

```html
<lib-content-placeholders [rounded]="true" [centered]="true">
  <lib-content-placeholders-img></lib-content-placeholders-img>
  <lib-content-placeholders-heading></lib-content-placeholders-heading>
</lib-content-placeholders>
```

##### ⏳ Exemplo de alternância de carregamento

Componente TypeScript

```ts
export class DynamicComponent {
  isLoading = true;

  ngOnInit() {
    setTimeout(() => (this.isLoading = false), 2000); // Simula chamada de API
  }
}
```

```html
<lib-content-placeholders *ngIf="isLoading">
  <lib-content-placeholders-text [lines]="5"></lib-content-placeholders-text>
</lib-content-placeholders>

<ng-container *ngIf="!isLoading">
  <p>Dados reais carregados!</p>
</ng-container>
```

##### 🎨 Customização de CSS

```css
.placeholder {
  background-color: #eee;
}

.animated {
  background: linear-gradient(90deg, #f0f0f0 25%, #e0e0e0 50%, #f0f0f0 75%);
  background-size: 200% 100%;
  animation: shimmer 1.5s infinite;
}

@keyframes shimmer {
  0% {
    background-position: -200% 0;
  }
  100% {
    background-position: 200% 0;
  }
}

/* Modo escuro */
@media (prefers-color-scheme: dark) {
  .placeholder {
    background-color: #2c2c2c;
  }
}
```

##### 🧩 Componentes e Propriedades

```html
<lib-content-placeholders></lib-content-placeholders>
```

| Propriedade | Tipo    | Padrão | Descrição                    |
| ----------- | ------- | ------ | ---------------------------- |
| `animated`  | boolean | true   | Ativa o efeito shimmer       |
| `rounded`   | boolean | false  | Adiciona bordas arredondadas |
| `centered`  | boolean | false  | Centraliza o conteúdo        |

Essas entradas são propagadas para todos os componentes filhos.

```html
<lib-content-placeholders-heading></lib-content-placeholders-heading>
```

| Propriedade | Tipo    | Padrão | Descrição                     |
| ----------- | ------- | ------ | ----------------------------- |
| `img`       | boolean | false  | Inclui uma imagem placeholder |

```html
<lib-content-placeholders-text></lib-content-placeholders-text>
```

| Propriedade | Tipo   | Padrão | Descrição                              |
| ----------- | ------ | ------ | -------------------------------------- |
| `lines`     | number | 4      | Número de linhas de texto renderizadas |

```html
<lib-content-placeholders-img></lib-content-placeholders-img>
```

Sem entradas específicas — herda estilos do pai.
Personalize o tamanho via CSS.

🪪 Licença

Distribuído sob a licença MIT.
Consulte o arquivo LICENSE
para mais detalhes.

💬 Contribuições

Contribuições são bem-vindas!
Abra um Pull Request ou Issue com sugestões de melhoria.

Feito com ❤️ para desenvolvedores Angular.
