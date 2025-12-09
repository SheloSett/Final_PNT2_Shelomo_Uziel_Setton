<template>
  <section class="card">
    <div class="card-header">
      <h2>Convertor de USD</h2>
    </div>

    <div class="card-body">

      <br>
      <hr>

      <!-- Tabla para representar los datos ingresados -->
      <h2>Detalle de Gastos</h2>
      <br>

      <div >
        <p>Ingrese Monto en pesos$: <input type="number" v-model="pesos"> </p>
        <p>Valor del dolar en pesos$: <input type="number" v-model="valorDolar" :disabled="actualizarDolar"> - Actualizacion <input type="checkbox" v-model="actualizarDolar" @change="actualizarValorDolar"> <span>{{ fechaActual }}</span></p>
        <p>Valor convertido <span>{{ valorConvertido }}</span></p>
      </div>



      <hr>
      <div class="respuestas">
        <p>Respuestas: 1:C-F - 2:B - 3:C - 4:A - 5:B</p>
      </div>

    </div>
  </section>

</template>

<script>
import {traerValorDolarOficial} from '../services/ApiDolar.js'

export default {
  name: 'respuestas',
  props: [],
  mounted() {

  },
  data() {
    return {
      pesos: 0,
      valorDolar: 0,
      actualizarDolar: false,
      fechaActual: null
    }
  },
  methods: {
    async actualizarValorDolar() {
      if (this.actualizarDolar){
        this.valorDolar = await traerValorDolarOficial()
        this.fechaActual = new Date().toLocaleString()
      }
    }
  },
  computed: {
    valorConvertido() {
      if (this.valorDolar > 0) {
        return (this.pesos / this.valorDolar).toFixed(2);
      }

      return 0;
    }

  }

}
</script>

<style scoped>
.card-header {
  background-color: indigo;
  color: white;
}
</style>
