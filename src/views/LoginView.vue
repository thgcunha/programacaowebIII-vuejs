<script setup>
import { ref } from 'vue'
import { useRouter } from 'vue-router'

const router = useRouter()
const email = ref('')
const senha = ref('')
const erro = ref('')

function entrar() {
  erro.value = ''

  if (email.value === 'admin@teste.com' && senha.value === '123456') {
    localStorage.setItem('usuarioLogado', JSON.stringify({ nome: 'Administrador', email: email.value }))
    router.push('/catalogo')
  } else {
    erro.value = 'Email ou senha incorretos.'
  }
}
</script>

<template>
  <main class="login-area">
    <section class="login-card" aria-labelledby="titulo-login">
      <h1 id="titulo-login">Entrar no catálogo</h1>
      <form @submit.prevent="entrar">
        <label for="email">Email</label>
        <input id="email" v-model="email" type="email" autocomplete="username" required>

        <label for="senha">Senha</label>
        <input id="senha" v-model="senha" type="password" autocomplete="current-password" required>

        <p v-if="erro" class="mensagem-erro" role="alert">{{ erro }}</p>
        <button type="submit">Entrar</button>
      </form>
    </section>
  </main>
</template>
