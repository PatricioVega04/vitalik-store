<script setup>
const supabase = useSupabaseClient()
const router = useRouter()
const email = ref('')
const password = ref('')
const errorMessage = ref('')

const login = async () => {
  errorMessage.value = ''
  const { error } =
    await supabase.auth.signInWithPassword({
      email: email.value,
      password: password.value
    })
  if (error) {
    errorMessage.value = error.message
    return
  }
  router.push('/admin')
}
</script>

<template>
  <main class="flex min-h-screen items-center justify-center bg-black p-6">
    <div class="w-full max-w-md rounded-3xl bg-zinc-900 p-6">
      <h1 class="mb-6 text-center text-3xl font-bold text-white">
        Login Admin
      </h1>
      <input
        v-model="email"
        type="email"
        placeholder="Email"
        class="mb-4 w-full rounded-xl bg-zinc-800 p-3 text-white"
      >
      <input
        v-model="password"
        type="password"
        placeholder="Contraseña"
        class="mb-4 w-full rounded-xl bg-zinc-800 p-3 text-white"
      >
      <p
        v-if="errorMessage"
        class="mb-4 text-red-500"
      >
        {{ errorMessage }}
      </p>
      <button @click="login" class="w-full rounded-xl bg-white py-3 font-bold text-black">
        Ingresar
      </button>
    </div>
  </main>
</template>