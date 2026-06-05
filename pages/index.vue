<script setup>
import {
  Moon,
  Sun,
  ShoppingBag
} from 'lucide-vue-next'

const supabase = useSupabaseClient()
const products = ref([])

// Traemos el contador global del carrito
const { cartCount } = useCart()

const bannerProduct = computed(() => {
  return products.value.find(
    product => product.is_banner
  )
})
const featuredProducts = computed(() => {
  return products.value.filter(
    p => p.featured
  )
})
const brands = computed(() => {
  return [
    ...new Set(
      products.value
        .map(p => p.brand)
        .filter(Boolean)
    )
  ]
})
const search = ref('')
const selectedBrand = ref('')
const selectedSize = ref(null)
const colorMode = useColorMode()

const toggleTheme = () => {
  colorMode.preference =
    colorMode.preference === 'dark'
      ? 'light'
      : 'dark'
}

const filteredProducts = computed(() => {
  let result = products.value

  if (selectedBrand.value) {
    result = result.filter(
      p => p.brand === selectedBrand.value
    )
  }

  if (selectedSize.value) {
    result = result.filter(
      p =>
        Number(
          p.sizes_stock?.[
            selectedSize.value
          ]
        ) > 0
    )
  }

  if (search.value) {
    result = result.filter(product =>
      product.name
        .toLowerCase()
        .includes(
          search.value.toLowerCase()
        )
    )
  }

  return result
})

const loadProducts = async () => {
  const { data } = await supabase
    .from('products')
    .select('*')
    .order('featured', {
      ascending: false
    })

  products.value = data
}

onMounted(() => {
  loadProducts()
})
</script>

<template>
  <main class="min-h-screen bg-white px-4 pb-32 text-black dark:bg-black dark:text-white" >
    <!-- Header -->
    <header class="sticky top-0 z-50 flex items-center justify-between bg-white dark:bg-black pt-4 pb-2 text-black dark:text-white">
      <!-- Logo a la izquierda para hacer espacio al carrito -->
      <div class="flex items-center">
        <img
          src="/logo.png"
          alt="Vitalik"
          class="h-14 object-contain invert dark:invert-0"
        />
      </div>

      <!-- Botones de Acción (Theme + Carrito) -->
      <div class="flex items-center gap-3">
        <!-- Botón Carrito -->
        <NuxtLink 
          to="/cart" 
          class="relative flex h-12 w-12 items-center justify-center rounded-full border border-zinc-200 dark:border-zinc-700 bg-zinc-100 dark:bg-zinc-900 transition"
        >
          <ShoppingBag :size="20" />
          <span 
            v-if="cartCount > 0" 
            class="absolute -right-1 -top-1 flex h-5 w-5 items-center justify-center rounded-full bg-red-500 text-[11px] font-bold text-white animate-pulse"
          >
            {{ cartCount }}
          </span>
        </NuxtLink>

        <!-- Botón Theme -->
        <button
          @click="toggleTheme" 
          class="flex h-12 w-12 items-center justify-center rounded-full border border-zinc-200 dark:border-zinc-700 bg-zinc-100 dark:bg-zinc-900 transition"
        >
          <Moon v-if="colorMode.preference === 'dark'" :size="20" />
          <Sun v-else :size="20" />
        </button>
      </div>
    </header>

    <!-- Banner -->
    <div v-if="bannerProduct" class="mb-8 mt-4">
      <NuxtLink
        :to="`/product/${bannerProduct.id}`"
        class="block overflow-hidden rounded-3xl"
      >
        <img
          :src="bannerProduct.images?.[0]"
          class="h-[400px] w-full object-cover"
        >
        <div class="bg-zinc-100 dark:bg-zinc-900 p-5">
          <p class="text-sm text-zinc-500 dark:text-zinc-400">
            NUEVO INGRESO
          </p>
          <h2 class="mt-1 text-3xl font-bold">
            {{ bannerProduct.name }}
          </h2>
          <p class="mt-2 text-zinc-500 dark:text-zinc-400">
            {{ bannerProduct.brand }}
          </p>
        </div>
      </NuxtLink>
    </div>

    <!-- Destacados -->
    <section v-if="featuredProducts.length" class="mt-8">
      <h2 class="mb-4 text-xl font-semibold">
        Destacados
      </h2>

      <div class="flex gap-4 overflow-x-auto pb-2 mb-4">
        <NuxtLink
          v-for="product in featuredProducts"
          :key="product.id"
          :to="`/product/${product.id}`"
          class="relative min-w-[180px]"
        >
          <div v-if="product.featured" class="absolute left-3 top-3 z-10 rounded-full bg-yellow-400 px-3 py-1 text-xs font-bold text-black">
            DESTACADO
          </div>
          <img
            :src="product.images[0]"
            class="h-52 w-full rounded-3xl object-cover"
          />
          <p class="mt-2 text-center text-sm font-medium">
            {{ product.name }}
          </p>
          <p class="text-xs uppercase text-zinc-500 text-center">
            {{ product.brand }}
          </p>
        </NuxtLink>
      </div>
    </section>

    <!-- Filtro marcas (Con estado activo) -->
    <div class="mt-6 flex gap-2 overflow-x-auto pb-2">
      <button 
        @click="selectedBrand = ''" 
        :class="[
          'rounded-full px-4 py-2 text-sm transition font-medium',
          selectedBrand === '' 
            ? 'bg-black text-white dark:bg-white dark:text-black' 
            : 'bg-zinc-100 text-zinc-800 dark:bg-zinc-900 dark:text-white'
        ]"
      >
        Todas
      </button>

      <button
        v-for="brand in brands"
        :key="brand"
        @click="selectedBrand = brand"
        :class="[
          'rounded-full px-4 py-2 text-sm transition font-medium',
          selectedBrand === brand 
            ? 'bg-black text-white dark:bg-white dark:text-black' 
            : 'bg-zinc-100 text-zinc-800 dark:bg-zinc-900 dark:text-white'
        ]"
      >
        {{ brand }}
      </button>
    </div>

    <!-- Filtro talles (Con estado activo) -->
    <div class="mt-2 flex gap-2 overflow-x-auto pb-2">
      <button 
        @click="selectedSize = null" 
        :class="[
          'rounded-full px-4 py-2 text-sm transition font-medium border',
          selectedSize === null 
            ? 'border-black bg-black text-white dark:border-white dark:bg-white dark:text-black' 
            : 'border-zinc-200 bg-transparent text-zinc-600 dark:border-zinc-700 dark:text-zinc-400'
        ]"
      >
        Todos
      </button>

      <button
        v-for="size in [39,40,41,42,43,44]"
        :key="size"
        @click="selectedSize = size"
        :class="[
          'rounded-full px-4 py-2 text-sm transition font-medium border',
          selectedSize === size 
            ? 'border-black bg-black text-white dark:border-white dark:bg-white dark:text-black' 
            : 'border-zinc-200 bg-transparent text-zinc-600 dark:border-zinc-700 dark:text-zinc-400'
        ]"
      >
        {{ size }}
      </button>
    </div>

    <!-- Productos -->
    <section class="mt-8">
      <h2 class="text-xl font-semibold">
        Productos
      </h2>
      <p class="mb-4 mt-1 text-sm text-zinc-500">
        {{ filteredProducts.length }} productos encontrados
      </p>

      <div class="grid grid-cols-2 gap-4">
        <NuxtLink
          v-for="product in filteredProducts"
          :key="product.id"
          :to="`/product/${product.id}`"
          class="overflow-hidden rounded-[34px] bg-zinc-100 transition active:scale-[0.98] dark:bg-zinc-900"
        >
          <div class="relative">
            <img
              :src="product.images[0]"
              class="h-52 w-full object-cover"
            />
            <div v-if="product.stock <= 0" class="absolute right-2 top-2 rounded-full bg-red-500 px-3 py-1 text-xs text-white">
              AGOTADO
            </div>
          </div>

          <div class="p-4">
            <h3 class="text-sm font-medium truncate">
              {{ product.name }}
            </h3>
            <p class="mt-1 text-xs uppercase text-zinc-500">
              {{ product.brand }} 
            </p>
            <p class="mt-1 text-lg font-bold">
              ${{ product.price.toLocaleString('es-AR') }}
            </p>
          </div>
        </NuxtLink>
      </div>
    </section>
  </main>
</template>