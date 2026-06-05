<script setup>
const supabase = useSupabaseClient()
const router = useRouter()
definePageMeta({
  middleware: ['admin']
})
const uploading = ref(false)
const form = ref({
  name: '',
  price: 0,
  brand: '',
  description: '',
  stock: 0,
  sizes_stock: {
    39: 0,
    40: 0,
    41: 0,
    42: 0,
    43: 0,
    44: 0,
    45: 0
  },
  images: [],
  featured: false,
  is_banner: false
})
const totalStock = computed(() => {
  return Object.values(
    form.value.sizes_stock
  ).reduce(
    (total, qty) =>
      total + Number(qty || 0),
    0
  )
})
const uploadImages = async (event) => {
  const files = event.target.files
  if (!files.length) return
  uploading.value = true
  for (const file of files) {
    const fileName =
      Date.now() +
      '-' +
      file.name.replaceAll(' ', '-')
    const { error } =
      await supabase.storage
        .from('products')
        .upload(
          fileName,
          file
        )
    if (error) {
      console.error(error)
      continue
    }
    const { data } =
      supabase.storage
        .from('products')
        .getPublicUrl(fileName)
    form.value.images.push(
      data.publicUrl
    )
  }
  uploading.value = false
}
const saveProduct = async () => {
  if (
    !form.value.name ||
    !form.value.price ||
    !form.value.brand ||
    !form.value.description
  ) {
    alert('Completá todos los campos')
    return
  }
  if (totalStock.value <= 0) {
    alert('Debe haber stock disponible')
    return
  }
  if (!form.value.images.length) {
    alert('Debés subir al menos una imagen')
    return
  }
  const productData = {
    name: form.value.name,
    price: Number(form.value.price),
    brand: form.value.brand,
    description: form.value.description,
    stock: totalStock.value,
    sizes_stock: form.value.sizes_stock,
    images: form.value.images,
    featured: form.value.featured,
    is_banner: form.value.is_banner
  }
  console.log('PRODUCTO A GUARDAR:')
  console.log(productData)
  const { data, error } = await supabase
    .from('products')
    .insert([productData])
    .select()
  console.log('DATA:')
  console.log(data)
  console.log('ERROR:')
  console.log(error)
  if (error) {
    alert(JSON.stringify(error, null, 2))
console.log(JSON.stringify(error, null, 2))
  }
  alert('Producto creado correctamente')
  router.push('/admin/products')
}
</script>

<template>
  <main class="min-h-screen bg-black p-6 text-white">
    <h1 class="mb-6 text-3xl font-bold">
      Nuevo Producto
    </h1>
    <div class="space-y-4">
      <input
        v-model="form.name"
        placeholder="Nombre"
        class="w-full rounded-xl bg-zinc-900 p-3"
      >
      <input
        v-model="form.price"
        type="number"
        placeholder="Precio"
        class="w-full rounded-xl bg-zinc-900 p-3"
      >
      <input
        v-model="form.brand"
        placeholder="Marca"
        class="w-full rounded-xl bg-zinc-900 p-3"
      >
      <textarea
        v-model="form.description"
        placeholder="Descripción"
        class="w-full rounded-xl bg-zinc-900 p-3"
      />
      <div>
        <p class="mb-3 font-bold">
          Stock por talle
        </p>
        <div
          v-for="size in [39,40,41,42,43,44,45]"
          :key="size"
          class="mb-2 flex items-center gap-3"
        >
          <span class="w-10">
            {{ size }}
          </span>
          <input
            v-model="form.sizes_stock[size]"
            type="number"
            min="0"
            class="rounded-xl bg-zinc-900 p-2"
          >
        </div>
      </div>
      <div class="font-bold text-green-400">
        Stock total: {{ totalStock }}
      </div>
      <input
        type="file"
        multiple
        accept="image/*"
        @change="uploadImages"
        class="w-full rounded-xl bg-zinc-900 p-3"
      >
      <p v-if="uploading" class="text-sm text-zinc-400">
        Subiendo imágenes...
      </p>

      <div v-if="form.images.length" class="flex gap-3 overflow-x-auto">
        <img
          v-for="(image,index) in form.images"
          :key="index"
          :src="image"
          class="h-24 w-24 rounded-xl object-cover"
        >
      </div>

      <label class="flex gap-2">
        <input v-model="form.featured" type="checkbox">
        Destacado
      </label>

      <label class="flex gap-2">
        <input v-model="form.is_banner" type="checkbox">
        Banner principal
      </label>

      <button @click="saveProduct" class="w-full rounded-xl bg-white py-3 font-bold text-black">
        Guardar Producto
      </button>
    </div>
  </main>
</template>