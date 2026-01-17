<script setup lang="ts">

  import { ref, reactive } from 'vue'
  import Alerta from './components/Alerta.vue'
  import Spinner from './components/Spinner.vue'
  import Cotizacion from './components/Cotizacion.vue'
  import useCripto from './composables/useCripto'

  // Tipos auxiliares
  interface Cotizar {
    moneda: string
    criptomoneda: string
  }

  // useCripto ya devuelve refs tipados desde su definición en TS
  const { monedas, criptomonedas, cargando, cotizacion, obtenerCotizacion, mostrarResultado } = useCripto()

  // error como ref<string>
  const error = ref<string>('')

  // cotizar como objeto reactivo con tipado explícito
  const cotizar = reactive<Cotizar>({
    moneda: '',
    criptomoneda: '',
  })

  const cotizarCripto = (): void => {
    // Validación de campos vacíos
    if (Object.values(cotizar).includes('')) {
      error.value = 'All fields are mandatory...'
      return
    }
    error.value = ''
    obtenerCotizacion(cotizar)
  }

</script>

<template>

</template>

<style scoped>

</style>
