import { ref, computed } from 'vue'

interface CartItem {
  id: string
  name: string
  brand: string
  price: number
  size: string
  image: string
  quantity: number
}

export const useCart = () => {
  // Estado global usando useState de Nuxt
  const cart = useState<CartItem[]>('cart', () => [])

  // Agregar al carrito
  const addToCart = (product: any, size: string) => {
    const existingItem = cart.value.find(
      item => item.id === product.id && item.size === size
    )

    if (existingItem) {
      existingItem.quantity++
    } else {
      cart.value.push({
        id: product.id,
        name: product.name,
        brand: product.brand,
        price: product.price,
        size: size,
        image: product.images?.[0] || '', 
        quantity: 1
      })
    }
  }

  // NUEVA: Actualizar cantidades (Sumar/Restar en la pantalla de carrito)
  const updateQuantity = (id: string, size: string, quantity: number) => {
    const item = cart.value.find(i => i.id === id && i.size === size)
    if (item && quantity > 0) {
      item.quantity = quantity
    }
  }

  // Eliminar un producto
  const removeFromCart = (id: string, size: string) => {
    cart.value = cart.value.filter(item => !(item.id === id && item.size === size))
  }

  // Vaciar carrito
  const clearCart = () => {
    cart.value = []
  }

  // Totales
  const cartTotal = computed(() => 
    cart.value.reduce((total, item) => total + (item.price * item.quantity), 0)
  )

  const cartCount = computed(() => 
    cart.value.reduce((total, item) => total + item.quantity, 0)
  )

  return {
    cart, // Retornamos 'cart' directo
    addToCart,
    updateQuantity, // Ahora expuesto para usar en cart.vue
    removeFromCart,
    clearCart,
    cartTotal,
    cartCount
  }
}