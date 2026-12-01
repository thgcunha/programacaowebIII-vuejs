<script>
import ProductCard from '../components/ProductCard.vue'

export default {
  components: { ProductCard },
  data() {
    return {
      usuario: 'Visitante',
      busca: '',
      itensNoCarrinho: 0,
      produtos: [
        { id: 1, nome: 'Caderno', preco: 24.90, imagem: '/imagens/caderno.jpg' },
        { id: 2, nome: 'Caneca', preco: 32.00, imagem: '/imagens/caneca.avif' },
        { id: 3, nome: 'Luminária', preco: 89.90, imagem: '/imagens/luminaria.jpg' },
        { id: 4, nome: 'Fone de ouvido', preco: 119.00, imagem: '/imagens/fone.jpg' },
        { id: 5, nome: 'Mouse', preco: 59.90, imagem: '/imagens/mouse.jpg' }
      ]
    }
  },
  computed: {
    produtosFiltrados() {
      const termo = this.busca.trim().toLocaleLowerCase('pt-BR')
      return this.produtos.filter(produto =>
        produto.nome.toLocaleLowerCase('pt-BR').includes(termo)
      )
    }
  },
  mounted() {
    const dados = localStorage.getItem('usuarioLogado')
    if (dados) this.usuario = JSON.parse(dados).nome
  },
  methods: {
    adicionarAoCarrinho() {
      this.itensNoCarrinho++
    },
    sair() {
      localStorage.removeItem('usuarioLogado')
      this.$router.push('/login')
    }
  }
}
</script>

<template>
  <header class="cabecalho">
    <div class="container cabecalho-conteudo">
      <div>
        <h1>Catálogo de Produtos</h1>
        <p class="saudacao">Olá, {{ usuario }}</p>
      </div>
      <div class="cabecalho-acoes">
        <p class="contador" aria-live="polite">Itens no carrinho: {{ itensNoCarrinho }}</p>
        <button class="botao-sair" type="button" @click="sair">Sair</button>
      </div>
    </div>
  </header>

  <main class="container">
    <div class="busca">
      <label for="busca-produto">Buscar produto pelo nome</label>
      <input id="busca-produto" v-model="busca" type="search" placeholder="Digite o nome de um produto">
    </div>

    <section aria-labelledby="titulo-produtos">
      <h2 id="titulo-produtos">Produtos disponíveis</h2>
      <div class="produtos">
        <ProductCard
          v-for="produto in produtosFiltrados"
          :key="produto.id"
          :nome="produto.nome"
          :preco="produto.preco"
          :imagem="produto.imagem"
          @adicionar="adicionarAoCarrinho"
        />
      </div>
      <p v-if="produtosFiltrados.length === 0" class="sem-resultados">Nenhum produto encontrado.</p>
    </section>
  </main>
</template>
