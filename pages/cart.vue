<script setup>
import { 
  ArrowLeft, 
  Trash2, 
  Plus, 
  Minus, 
  ShoppingBag 
} from 'lucide-vue-next'

const supabase = useSupabaseClient()

// Importamos usando exactamente las propiedades de tu useCart
const { 
  cart, // Mapeado directo al estado del useState
  cartCount, 
  cartTotal,    
  updateQuantity, 
  removeFromCart,
  clearCart
} = useCart()

const isProcessing = ref(false)

const checkout = async () => {
  if (cart.value.length === 0) return
  
  isProcessing.value = true
  try {
    // Simulación de pasarela de pago o inserción en base de datos
    alert('¡Gracias por tu compra en Vitalik Sneakers!')
    clearCart()
  } catch (error) {
    console.error('Error en el checkout:', error)
  } finally {
    isProcessing.value = false
  }
}
</script>

<template>
  <main class="min-h-screen bg-white px-4 pb-32 text-black dark:bg-black dark:text-white">
    
    <!-- Header del Carrito -->
    <header class="sticky top-0 z-50 flex items-center gap-4 bg-white dark:bg-black pt-4 pb-2 text-black dark:text-white">
      <NuxtLink 
        to="/" 
        class="flex h-12 w-12 items-center justify-center rounded-full border border-zinc-200 dark:border-zinc-700 bg-zinc-100 dark:bg-zinc-900 transition"
      >
        <ArrowLeft :size="20" />
      </NuxtLink>
      <div>
        <h1 class="text-xl font-bold">Tu Carrito</h1>
        <p class="text-xs text-zinc-500">{{ cartCount }} productos seleccionados</p>
      </div>
    </header>

    <!-- Estado Vacío -->
    <div v-if="!cart || cart.length === 0" class="mt-20 flex flex-col items-center justify-center text-center">
      <div class="flex h-20 w-20 items-center justify-center rounded-full bg-zinc-100 dark:bg-zinc-900 mb-4 text-zinc-400">
        <ShoppingBag :size="32" />
      </div>
      <h2 class="text-lg font-semibold">Tu carrito está vacío</h2>
      <p class="mt-1 text-sm text-zinc-500 max-w-[250px]">
        Explora nuestra tienda y encuentra tus productos favoritos.
      </p>
      <NuxtLink 
        to="/" 
        class="mt-6 rounded-full bg-black text-white dark:bg-white dark:text-black px-6 py-3 text-sm font-medium transition active:scale-95"
      >
        Volver a la tienda
      </NuxtLink>
    </div>

    <!-- Lista de Productos -->
    <section v-else class="mt-6 space-y-4">
      <div 
        v-for="item in cart" 
        :key="`${item.id}-${item.size}`"
        class="flex gap-4 overflow-hidden rounded-[24px] bg-zinc-100 p-3 dark:bg-zinc-900"
      >
        <!-- Imagen (Usa item.image en string directo que armaste) -->
        <img 
          :src="item.image" 
          :alt="item.name"
          class="h-24 w-24 rounded-2xl object-cover flex-shrink-0"
        />

        <!-- Info del Producto -->
        <div class="flex flex-1 flex-col justify-between py-1">
          <div>
            <div class="flex items-start justify-between gap-2">
              <h3 class="text-sm font-medium line-clamp-1">{{ item.name }}</h3>
              <button 
                @click="removeFromCart(item.id, item.size)"
                class="text-zinc-400 hover:text-red-500 transition"
              >
                <Trash2 :size="16" />
              </button>
            </div>
            <p class="text-xs uppercase text-zinc-400 mt-0.5">{{ item.brand }}</p>
            <!-- Mapeado a item.size -->
            <p v-if="item.size" class="text-[11px] mt-1 inline-block bg-zinc-200 dark:bg-zinc-800 px-2 py-0.5 rounded-full font-medium">
              Talle: {{ item.size }}
            </p>
          </div>

          <!-- Precio y Controles de Cantidad -->
          <div class="flex items-center justify-between mt-2">
            <span class="text-base font-bold">
              ${{ (item.price * item.quantity).toLocaleString('es-AR') }}
            </span>

            <!-- Selector de cantidad -->
            <div class="flex items-center gap-1 rounded-full border border-zinc-200 dark:border-zinc-700 bg-white dark:bg-zinc-950 p-1">
              <button 
                @click="updateQuantity(item.id, item.size, item.quantity - 1)"
                class="flex h-7 w-7 items-center justify-center rounded-full hover:bg-zinc-100 dark:hover:bg-zinc-900 text-zinc-600 dark:text-zinc-400"
                :disabled="item.quantity <= 1"
              >
                <Minus :size="12" />
              </button>
              <span class="w-6 text-center text-xs font-semibold">
                {{ item.quantity }}
              </span>
              <button 
                @click="updateQuantity(item.id, item.size, item.quantity + 1)"
                class="flex h-7 w-7 items-center justify-center rounded-full hover:bg-zinc-100 dark:hover:bg-zinc-900 text-zinc-600 dark:text-zinc-400"
              >
                <Plus :size="12" />
              </button>
            </div>
          </div>
        </div>
      </div>

      <!-- Resumen Fijo Abajo -->
      <div class="fixed bottom-0 left-0 right-0 z-40 border-t border-zinc-100 dark:border-zinc-900 bg-white/80 dark:bg-black/85 px-4 pt-4 pb-8 backdrop-blur-lg">
        <div class="flex items-center justify-between mb-4">
          <span class="text-sm font-medium text-zinc-500">Total estimado</span>
          <span class="text-2xl font-black">
            ${{ cartTotal ? cartTotal.toLocaleString('es-AR') : '0' }}
          </span>
        </div>

        <button 
          @click="checkout"
          :disabled="isProcessing"
          class="w-full rounded-full bg-black text-white dark:bg-white dark:text-black py-4 text-center text-sm font-bold shadow-lg transition active:scale-[0.99] disabled:opacity-50"
        >
          {{ isProcessing ? 'Procesando...' : 'Iniciar Compra' }}
        </button>
      </div>
    </section>

  </main>
</template>