const app = Vue.createApp({
  data() {
    return {
      busca: '',
      itensNoCarrinho: 0,
      produtos: [
        { id: 1, nome: 'Caderno', preco: 24.90, imagem: 'imagens/caderno.jpg' },
        { id: 2, nome: 'Caneca', preco: 32.00, imagem: 'imagens/caneca.jpg' },
        { id: 3, nome: 'Luminária', preco: 89.90, imagem: 'imagens/luminaria.jpg' },
        { id: 4, nome: 'Fone de ouvido', preco: 119.00, imagem: 'imagens/fone.jpg' }
      ]
    };
  },
  computed: {
    produtosFiltrados() {
      const termo = this.busca.trim().toLocaleLowerCase('pt-BR');
      return this.produtos.filter(produto =>
        produto.nome.toLocaleLowerCase('pt-BR').includes(termo)
      );
    }
  },
  methods: {
    adicionarAoCarrinho() {
      this.itensNoCarrinho++;
    }
  }
});

app.component('product-card', ProductCard);
app.mount('#app');
