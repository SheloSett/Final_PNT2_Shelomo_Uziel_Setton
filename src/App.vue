<template>
  <div class="container-fluid mt-3">
    <div class="card">
      <header class="card-header">
        <h1>App.vue FINAL</h1>
      </header>
      <main class="card-body">
        <br>
        <Conversor />
      </main>
    </div>
  </div>
</template>

<script>
/* componentes de simple archivo (template, script y style) */
import Conversor from './components/Conversor.vue'

export default {
  name: 'app',
  components: {
    Conversor
  }
}
</script>

<style scoped>
.card-header {
  background-color: seagreen;
  color: white;
}
</style>
