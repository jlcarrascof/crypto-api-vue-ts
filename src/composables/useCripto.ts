import { ref, onMounted, computed } from 'vue'

    // Tipos auxiliares
    interface Moneda {
        codigo: string
        texto: string
    }

    interface Cotizar {
        moneda: string
        criptomoneda: string
    }

    interface Cotizacion {
        IMAGEURL: string
        PRICE: string
        HIGHDAY: string
        LOWDAY: string
        CHANGEPCT24HOUR: string
        LASTUPDATE: string
    }

    // El tipo de criptomoneda viene de la API de CryptoCompare
    interface CriptoMoneda {
        CoinInfo: {
            Name: string
            FullName: string
        }
    }

    export default function useCripto() {
        const criptomonedas = ref<CriptoMoneda[]>([])
        const monedas = ref<Moneda[]>([
            { codigo: 'USD', texto: 'Dolar de Estados Unidos' },
            { codigo: 'MXN', texto: 'Peso Mexicano' },
            { codigo: 'EUR', texto: 'Euro' },
            { codigo: 'GBP', texto: 'Libra Esterlina' },
        ])

        const cotizacion = ref<Cotizacion>({
            IMAGEURL: '',
            PRICE: '',
            HIGHDAY: '',
            LOWDAY: '',
            CHANGEPCT24HOUR: '',
            LASTUPDATE: ''
        })


        const cargando = ref<boolean>(false)

        onMounted(() => {
            const url =
            'https://min-api.cryptocompare.com/data/top/mktcapfull?tsym=USD&limit=20'
            fetch(url)
            .then((respuesta) => respuesta.json())
            .then(({ Data }) => (criptomonedas.value = Data))
        })

        const obtenerCotizacion = async (cotizar: Cotizar): Promise<void> => {
            cargando.value = true
            cotizacion.value = {
                IMAGEURL: '',
                PRICE: '',
                HIGHDAY: '',
                LOWDAY: '',
                CHANGEPCT24HOUR: '',
                LASTUPDATE: ''
            }

            try {
                const { moneda, criptomoneda } = cotizar
                const url = `https://min-api.cryptocompare.com/data/pricemultifull?fsyms=${criptomoneda}&tsyms=${moneda}`

                const answer = await fetch(url)
                const data = await answer.json()

                cotizacion.value = data.DISPLAY[criptomoneda][moneda] as Cotizacion
            } catch (error) {
                console.error(error)
            } finally {
                cargando.value = false
            }
        }

        const mostrarResultado = computed<boolean>(() => {
            return Object.values(cotizacion.value).length > 0
        })

        return {
            monedas,
            criptomonedas,
            cargando,
            cotizacion,
            obtenerCotizacion,
            mostrarResultado,
        }
    }