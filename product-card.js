// Componente reutilizado para cada produto do catálogo.
const ProductCard = {
  props: {
    nome: String,
    preco: Number,
    imagem: String
  },
  emits: ['adicionar'],
  template: `
    <article class="produto-card">
      <img :src="imagem" :alt="'Imagem de ' + nome" width="240" height="180">
      <h3>{{ nome }}</h3>
      <p class="preco">{{ preco.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' }) }}</p>
      <button type="button" @click="$emit('adicionar')">Adicionar ao Carrinho</button>
    </article>
  `
};
