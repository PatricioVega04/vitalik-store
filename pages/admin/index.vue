<script setup>
const router = useRouter()
definePageMeta({
  middleware: ['admin']
})
</script>

<template>
  <main class="min-h-screen bg-black p-6 text-white">
    <h1 class="text-3xl font-bold">
      Panel Admin
    </h1>
    <div class="mt-8 grid gap-4">
      <button
        @click="router.push('/admin/products')"
        class="rounded-2xl bg-white p-4 text-black"
      >
        Gestionar Productos
      </button>
    </div>
  </main>
</template>