<script setup>
const route = useRoute()
const router = useRouter()
const supabase = useSupabaseClient()

// Importamos la acción de agregar al carrito desde el composable
const { addToCart } = useCart()

const product = ref(null)
const selectedSize = ref(null)
const activeImage = ref(0)

const loadProduct = async () => {
  const { data, error } = await supabase
    .from('products')
    .select('*')
    .eq('id', route.params.id)
    .single()
  
  if (error) {
    console.error(error)
    return
  }
  
  product.value = data
}

// Nueva función para manejar el clic en el botón
const handleAddToCart = () => {
  if (!product.value || !selectedSize.value) return

  // Agregamos al estado global
  addToCart(product.value, selectedSize.value)

  // Feedback simple y redirección al inicio para seguir comprando
  // (Más adelante podemos redirigir a '/cart' cuando exista esa página)
  alert('¡Producto agregado al carrito!')
  router.push('/') 
}

onMounted(() => {
  loadProduct()
})
</script>

<template>
  <main class="min-h-screen bg-black pb-32 text-white">
    <div v-if="product">

      <!-- Imagen principal -->
      <div class="relative">
        <img
          :src="product.images?.[activeImage]"
          class="h-[430px] w-full object-cover"
        >
        <NuxtLink to="/" class="absolute left-4 top-4 flex h-11 w-11 items-center justify-center rounded-full bg-black/50 backdrop-blur">
          ←
        </NuxtLink>
      </div>

      <!-- Miniaturas -->
      <div v-if="product.images?.length" class="mt-4 flex gap-3 overflow-x-auto px-4">
        <button
          v-for="(image, index) in product.images"
          :key="index"
          @click="activeImage = index"
          :class="[
            'overflow-hidden rounded-2xl border-2 min-w-[72px]',
            activeImage === index
              ? 'border-white'
              : 'border-zinc-800'
          ]"
        >
          <img :src="image" class="h-20 w-20 object-cover">
        </button>
      </div>

      <!-- Info -->
      <section class="mt-6 rounded-t-[42px] bg-zinc-950 p-5">
        <h1 class="text-3xl font-bold">
          {{ product.name }}
        </h1>
        <div v-if="product.featured" class="mt-3 inline-block rounded-full bg-yellow-400 px-3 py-1 text-xs font-bold text-black">
         ⭐ DESTACADO
        </div>

        <p class="mt-2 text-zinc-400">
          {{ product.brand }}
        </p>
        
        <p v-if="product.stock <= 0" class="mt-3 font-bold text-red-500">
          Sin stock
        </p>

        <p class="mt-2 text-3xl font-bold">
          ${{ product.price?.toLocaleString('es-AR') }}
        </p>

        <p class="mt-5 leading-7 text-zinc-400">
          {{ product.description }}
        </p>

        <!-- Talles -->
        <div class="mt-8">
          <h3 v-if="product.stock > 0" class="mb-4 text-lg font-semibold">
            Elegí tu talle
          </h3>

          <div v-if="product.stock > 0 && product.sizes_stock" class="flex flex-wrap gap-3">
            <button
              v-for="(stock, size) in product.sizes_stock"
              :key="size"
              :disabled="Number(stock) <= 0"
              @click="selectedSize = size"
              :class="[
                'rounded-xl border px-4 py-3 transition',
                Number(stock) <= 0
                  ? 'cursor-not-allowed border-zinc-800 opacity-30'
                  : selectedSize == size
                  ? 'border-white bg-white text-black'
                  : 'border-zinc-700 text-white'
              ]"
            >
              {{ size }} <span class="ml-2 text-xs opacity-70"> ({{ stock }}) </span>
            </button>
          </div>
        </div>
      </section>

      <!-- Botón Agregar al Carrito -->
      <button 
        v-if="product.stock > 0" 
        @click="handleAddToCart"
        :disabled="!selectedSize"
        :class="[
          'fixed bottom-5 left-1/2 z-50 flex h-14 w-[92%] max-w-[430px] -translate-x-1/2 items-center justify-center rounded-full font-semibold transition',
          selectedSize
            ? 'bg-white text-black cursor-pointer hover:bg-gray-200'
            : 'pointer-events-none bg-zinc-800 text-zinc-500'
        ]"
      >
        {{ selectedSize ? 'Agregar al carrito' : 'Seleccioná un talle' }}
      </button>

    </div>
  </main>
</template>