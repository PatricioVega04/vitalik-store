<script setup>
const supabase = useSupabaseClient()
const products = ref([])
definePageMeta({
  middleware: ['admin']
})
const loadProducts = async () => {
  const { data, error } = await supabase
    .from('products')
    .select('*')
    .order('id')
  if (error) {
    console.error(error)
    return
  }
  products.value = data || []
}

const deleteProduct = async (id) => {
  const confirmDelete = confirm(
    '¿Eliminar producto?'
  )
  if (!confirmDelete)
    return
  const { error } = await supabase
    .from('products')
    .delete()
    .eq('id', id)
  if (error) {
    console.error(error)
    return
  }
  loadProducts()
}
onMounted(loadProducts)
</script>
<template>
  <main class="min-h-screen bg-black p-6 text-white">
    <div class="mb-8 flex items-center justify-between">
      <div>
        <h1 class="text-3xl font-bold">
          Productos
        </h1>

        <p class="text-zinc-400">
          {{ products.length }} productos
        </p>
      </div>
      <NuxtLink to="/admin/new-product" class="rounded-xl bg-white px-4 py-2 text-black">
        + Nuevo
      </NuxtLink>
    </div>
    <div v-if="!products.length" class="rounded-2xl bg-zinc-900 p-8 text-center">
      No hay productos cargados
    </div>

    <div v-for="product in products" :key="product.id" class="mb-4 rounded-2xl bg-zinc-900 p-4">
      <div class="flex items-center gap-4">
        <img
          :src="product.images?.[0]"
          class="h-24 w-24 rounded-xl object-cover"
        />
        <div class="flex-1">
          <h2 class="font-bold">
            {{ product.name }}
          </h2>

          <p class="mt-1 text-zinc-400">
            {{ product.brand }}
          </p>

          <p class="mt-1 text-lg font-bold">
            ${{ Number(product.price).toLocaleString('es-AR') }}
          </p>

          <p class="text-sm text-zinc-500">
            Stock: {{ product.stock }}
          </p>

          <div class="mt-2 flex gap-2">
            <span v-if="product.featured" class="rounded-full bg-yellow-500 px-2 py-1 text-xs text-black">
              Destacado
            </span>
            <span v-if="product.is_banner" class="rounded-full bg-green-500 px-2 py-1 text-xs text-black">
              Banner
            </span>
          </div>
        </div>
      </div>
      <div class="mt-4 flex gap-2">
        <NuxtLink :to="`/admin/edit/${product.id}`" class="rounded-xl bg-blue-500 px-4 py-2">
          Editar
        </NuxtLink>

        <button @click="deleteProduct(product.id)" class="rounded-xl bg-red-500 px-4 py-2">
          Eliminar
        </button>
      </div>
    </div>
  </main>
</template>