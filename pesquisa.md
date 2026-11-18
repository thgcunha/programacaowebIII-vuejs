# Projeto Prático — Vue.js: da teoria à prática

**Curso:** Engenharia de Software  
**Disciplina:** Programação Web I  
**Professor:** Cláudio  
**Acadêmico:** Thiago Gonçalves Cunha  
**Turma:** ESN5/2026-2  
**Data:** 18/11/2026

## Introdução

O catálogo desenvolvido neste trabalho aplica Vue.js 3 com Vite a uma situação simples: mostrar produtos, pesquisar pelo nome e atualizar um contador de carrinho. O exercício relaciona HTML e CSS, já estudados na disciplina, com a interação feita em JavaScript.

## 1. Contexto histórico e definição do Vue.js

O Vue.js foi criado por Evan You em 2014. É um framework JavaScript para construir interfaces web com HTML, CSS e JavaScript. Nele, a tela é descrita a partir dos dados da aplicação; quando os dados mudam, o Vue atualiza a apresentação. Esse modo declarativo evita escrever, para cada interação, instruções manuais de alteração dos elementos da página.

Uma biblioteca costuma resolver uma parte específica de um problema, deixando outras escolhas para o desenvolvedor; o React é tradicionalmente classificado como biblioteca de interfaces. Um framework fornece uma estrutura mais abrangente para desenvolver a aplicação; o Angular é um exemplo. A distinção não é rígida, pois bibliotecas podem ser combinadas com outras ferramentas. O Vue é chamado de *progressivo* porque pode ser usado em uma página pequena ou em um projeto maior. Sua sintaxe próxima do HTML, a reatividade e os componentes reutilizáveis tornam essa adoção gradual possível.

## 2. Conceitos fundamentais do Vue.js

**Reatividade.** O Vue acompanha os dados usados na interface. Se `itensNoCarrinho` passa de 0 para 1, o contador mostrado na tela muda sem recarregar a página. Sem esse mecanismo, seria preciso localizar o elemento do contador no DOM e trocar seu texto manualmente após cada clique. O estado da aplicação e o texto visível poderiam ficar diferentes se uma dessas etapas fosse esquecida.

**Data binding.** É a ligação entre dados e elementos da interface. `{{ itensNoCarrinho }}` apresenta o valor do estado. No campo de busca, `v-model="busca"` mantém o texto digitado ligado à variável `busca`. Já `:nome="produto.nome"` envia dinamicamente o nome de um produto ao componente que o exibirá. São formas de usar os dados no HTML sem repetir valores fixos.

**Componentização.** Um componente reúne uma parte reutilizável da interface. O `ProductCard.vue` mostra imagem, nome, preço e botão para cada produto. Ele recebe essas informações por *props*. Quando o botão é clicado, emite o evento `adicionar`; o componente pai recebe o evento e aumenta o contador. Assim, o card apresenta o produto e o pai controla o estado geral. Uma mudança no card é feita uma vez e aparece em todos os produtos.

**Busca calculada.** A propriedade `computed` `produtosFiltrados` seleciona os produtos cujo nome contém o texto de `busca`. Quando o texto muda, a lista exibida é atualizada. O `v-for` cria os cards dessa lista, e o `v-if` mostra uma mensagem caso a pesquisa não encontre produtos.

## 3. Vantagens e desvantagens do Vue.js

O Vue é uma tecnologia madura, mantida ativamente e com documentação oficial ampla. Para quem já conhece HTML e JavaScript, sua sintaxe tende a facilitar o aprendizado. Componentes reduzem repetição, favorecem manutenção e podem ser integrados gradualmente a páginas existentes. Em projetos maiores, o ecossistema oferece recursos adicionais, mas não é necessário adotá-los neste exercício.

Por outro lado, usar Vue não dispensa conhecer JavaScript, eventos e organização de estado. Uma aplicação grande exige decisões sobre estrutura, ferramentas e dependências, o que aumenta a complexidade. Nesta versão, o Vite compila os arquivos `.vue` e facilita a execução local, mas exige Node.js e instalação de pacotes. Uma versão por CDN dispensaria essa etapa, porém não usaria diretamente componentes `.vue`.

O Vue é adequado quando uma interface precisa reagir a ações e repetir elementos com dados diferentes, como neste catálogo. Para uma página sem interação, HTML e CSS podem ser suficientes.

## 4. UI/UX no desenvolvimento com Vue.js

**UI** é a interface visível: campo de busca, cards, textos, cores e botões. **UX** é a experiência ao utilizá-la: encontrar um produto, entender o resultado de um clique e navegar em diferentes telas. Uma boa aparência ajuda, mas a resposta clara às ações também é necessária.

Neste projeto, o contador muda logo após o clique e a busca filtra os produtos enquanto o usuário digita. A mensagem de resultado vazio evita dúvida quando nada é encontrado. O card reutilizado mantém as informações organizadas do mesmo modo em toda a lista. O CSS adapta a grade e o cabeçalho para computadores e celulares, com espaçamento e contraste para facilitar a leitura.

A usabilidade também depende de acessibilidade: o campo tem `<label>`, as imagens possuem texto alternativo, os controles são botões reais e o foco pelo teclado é visível. O contador usa `aria-live` para comunicar mudanças a tecnologias assistivas. Essas escolhas tornam a interação mais compreensível sem acrescentar funções além das pedidas.

## Conclusão

O catálogo mostra a relação entre os conceitos estudados: *props* levam dados aos cards, eventos comunicam cliques ao componente pai, a reatividade atualiza o contador, e `v-model` com `computed` mantém a busca sincronizada com a lista. A interface continua simples de usar e de explicar.

## Referências consultadas

- VUE.JS. *Introduction*. https://vuejs.org/guide/introduction.html
- VUE.JS. *Quick Start*. https://vuejs.org/guide/quick-start.html
- VUE.JS. *Components Basics*. https://vuejs.org/guide/essentials/component-basics.html
- VUE.JS. *Props*. https://vuejs.org/guide/components/props.html
- VUE.JS. *Form Input Bindings*. https://vuejs.org/guide/essentials/forms.html
- VUE.JS. *Computed Properties*. https://vuejs.org/guide/essentials/computed.html
- VUE.JS. *Frequently Asked Questions*. https://vuejs.org/about/faq.html

Todos os endereços acima foram consultados em 06/11/2026 e revisados em 18/11/2026.
