<script setup>
definePageMeta({
  middleware: ['admin']
})
const supabase = useSupabaseClient()
const route = useRoute()
const router = useRouter()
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
    form.value.sizes_stock || {}
  ).reduce(
    (total, qty) => total + Number(qty || 0),
    0
  )
})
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

  console.log('PRODUCTO CARGADO')
  console.log(data)

  form.value = {
    name: data.name || '',
    price: data.price || 0,
    brand: data.brand || '',
    description: data.description || '',
    images: data.images || [],
    featured: data.featured || false,
    is_banner: data.is_banner || false,

    sizes_stock: {
      39: Number(data.sizes_stock?.['39'] || 0),
      40: Number(data.sizes_stock?.['40'] || 0),
      41: Number(data.sizes_stock?.['41'] || 0),
      42: Number(data.sizes_stock?.['42'] || 0),
      43: Number(data.sizes_stock?.['43'] || 0),
      44: Number(data.sizes_stock?.['44'] || 0),
      45: Number(data.sizes_stock?.['45'] || 0)
    }
  }
}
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
        .upload(fileName, file)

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
const removeImage = (index) => {
  form.value.images.splice(index, 1)
}
const updateProduct = async () => {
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
    alert('Debe haber al menos una imagen')
    return
  }
  const { error } = await supabase
    .from('products')
    .update({
      name: form.value.name,
      price: Number(form.value.price),
      brand: form.value.brand,
      description: form.value.description,
      stock: totalStock.value,
      sizes_stock: form.value.sizes_stock,
      images: form.value.images,
      featured: form.value.featured,
      is_banner: form.value.is_banner
    })
    .eq('id', route.params.id)
  if (error) {
    console.error(error)
    alert('Error al actualizar')
    return
  }
  alert('Producto actualizado')
  router.push('/admin/products')
}
onMounted(() => {
  loadProduct()
})
</script>

<template>
  <main class="min-h-screen bg-black p-6 text-white">

    <h1 class="mb-6 text-3xl font-bold">
      Editar Producto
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
      <p
        v-if="uploading"
        class="text-sm text-zinc-400"
      >
        Subiendo imágenes...
      </p>
      <div
        v-if="form.images.length"
        class="flex gap-3 overflow-x-auto"
      >
        <div
          v-for="(image,index) in form.images"
          :key="index"
          class="relative"
        >

          <img
            :src="image"
            class="h-24 w-24 rounded-xl object-cover"
          >
          <button
            @click="removeImage(index)"
            class="absolute right-0 top-0 rounded bg-red-500 px-2 py-1 text-xs"
          >
            X
          </button>
        </div>
      </div>
      <label class="flex gap-2">
        <input
          v-model="form.featured"
          type="checkbox"
        >
        Destacado
      </label>
      <label class="flex gap-2">
        <input
          v-model="form.is_banner"
          type="checkbox"
        >
        Banner principal
      </label>
      <button @click="updateProduct" class="w-full rounded-xl bg-green-500 py-3 font-bold text-black">
        Guardar Cambios
      </button>
    </div>
  </main>
</template>