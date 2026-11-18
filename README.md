# Catálogo de Produtos com Vue.js 3

Projeto da disciplina **Programação Web I**. A aplicação exibe cinco produtos, filtra pelo nome e atualiza o contador do carrinho sem recarregar a página.

## Tecnologias

- Vue.js 3 com componentes `.vue`
- Vite 6, compatível com Node.js 18, 20 ou 22 e versões posteriores
- HTML5 e CSS3

## Como executar

No terminal, dentro desta pasta `p2`:

```bash
npm install
npm run dev
```

Abra o endereço informado pelo Vite, normalmente `http://localhost:5173/`. Digite **mouse** na busca e clique em **Adicionar ao Carrinho** para ver o contador mudar. Para conferir a versão de produção, execute `npm run build`.

O carrinho deste exercício é somente um contador; não há finalização de compra. `node_modules/` e `dist/` são gerados automaticamente e não são enviados ao GitHub.

## Organização e conceitos

A pasta `p2` é a raiz do projeto Vite e do repositório Git, sem criar outra pasta `catalogo-produtos` dentro dela.

| Arquivo | Função |
| --- | --- |
| `index.html` | Contém o elemento `#app` onde o Vue é montado. |
| `src/main.js` | Importa o CSS e inicia o componente principal. |
| `src/App.vue` | Guarda os produtos e o contador, usa `v-model` na busca e `computed` para filtrar a lista. |
| `src/components/ProductCard.vue` | Recebe nome, preço e imagem por props; emite `adicionar` ao clicar no botão. |
| `src/style.css` | Define os estilos globais e o layout responsivo. |
| `public/imagens/` | Guarda as fotos locais dos produtos. |

As fotos de [caderno](https://commons.wikimedia.org/wiki/File:A_notebook.jpg), [luminária](https://commons.wikimedia.org/wiki/File:Black_desk_lamp.jpg), [fone](https://commons.wikimedia.org/wiki/File:Audio-Technica_Headphones_(Custom_Earpads).jpg) e [mouse](https://commons.wikimedia.org/wiki/File:ComputerMouseCloseup.jpg) vieram do Wikimedia Commons, sob licença [CC0](https://creativecommons.org/publicdomain/zero/1.0/). A imagem da caneca já estava no projeto anterior e foi preservada na migração; sua origem não está documentada.

A pesquisa teórica está nesta pasta em `Thiago_Goncalves_Cunha_VueJS.pdf`, com fonte editável em `pesquisa.md`. O PDF é entregue separadamente e fica fora do Git por causa do `.gitignore`. Como a apostila da disciplina não foi disponibilizada, a pesquisa usa a [documentação oficial do Vue.js](https://vuejs.org/guide/introduction.html).
