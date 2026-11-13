# Catálogo de Produtos com Vue.js 3

Projeto da disciplina **Programação Web I**. A aplicação mostra quatro produtos, filtra a lista pelo nome e atualiza um contador de itens no carrinho sem recarregar a página.

## Tecnologias

- HTML5 e CSS3
- Vue.js 3 na distribuição global, sem Vite ou compilação
- JavaScript sem ferramentas de compilação

## Como executar

1. Abra `index.html` em um navegador atual.
2. Digite no campo de busca e clique em **Adicionar ao Carrinho** para testar.

Não é necessário instalar pacotes, iniciar um servidor ou estar conectado à internet. `vue.global.prod.js` é uma cópia local da distribuição oficial do Vue 3.5.22, que também pode ser carregada por CDN. Sua licença está em `LICENSE-VUE.txt`. O carrinho deste exercício é somente um **contador**; o enunciado não pede compra ou pagamento.

## Organização dos arquivos

O esquema de pastas do enunciado é uma **sugestão para projetos com Vite**. Como o trabalho também permite usar Vue sem Vite, este projeto mantém os arquivos diretamente na pasta principal: `index.html` contém a interface, `app.js` guarda os dados e a busca, e `product-card.js` é o componente equivalente ao `ProductCard.vue`. Por isso, `src/`, `main.js` e `package.json` não são necessários aqui.

## Onde estão os conceitos pedidos

| Conceito | Arquivo | Como funciona |
| --- | --- | --- |
| Componente reutilizável e props | `product-card.js` | O card recebe nome, preço e imagem. |
| Evento do filho para o pai | `product-card.js` e `index.html` | O botão emite `adicionar`; o componente principal escuta. |
| Estado reativo do carrinho | `app.js` | `itensNoCarrinho` aumenta a cada evento recebido. |
| Busca com `v-model` | `index.html` | O texto digitado atualiza a variável `busca`. |
| Filtro com `computed` | `app.js` | `produtosFiltrados` calcula a lista exibida. |
| Layout responsivo | `style.css` | A grade se adapta e o cabeçalho muda em telas pequenas. |

As fotos estão salvas na pasta `imagens/`, então o catálogo funciona sem carregar imagens da internet. Elas foram obtidas do Wikimedia Commons sob licença [CC0](https://creativecommons.org/publicdomain/zero/1.0/): [caderno](https://commons.wikimedia.org/wiki/File:A_notebook.jpg), [caneca](https://commons.wikimedia.org/wiki/File:Coffee_in_a_mug.jpg), [luminária](https://commons.wikimedia.org/wiki/File:Black_desk_lamp.jpg) e [fone](https://commons.wikimedia.org/wiki/File:Audio-Technica_Headphones_(Custom_Earpads).jpg).

A pesquisa teórica permanece na pasta local em `Thiago_Goncalves_Cunha_VueJS.pdf`; `pesquisa.md` é a versão editável. Os PDFs são ignorados pelo Git porque o enunciado pede o documento teórico como entrega separada do repositório do código. Como a apostila da disciplina não foi disponibilizada, a pesquisa usa a [documentação oficial do Vue.js](https://vuejs.org/guide/introduction.html).
