export interface Product {
  id: string
  slug: string
  name: string
  price: number
  compareAtPrice?: number
  currency: string
  category: string
  images: string[]
  sizes: string[]
  colors: string[]
  stockByVariant: Record<string, number>
  description: string
  material?: string
  care?: string
  tags: string[]
}

export interface CartItem {
  productId: string
  slug: string
  name: string
  price: number
  image: string
  size: string
  color: string
  quantity: number
}

export interface Review {
  id: string
  author: string
  rating: number
  date: string
  comment: string
}

export interface Order {
  id: string
  orderNumber: string
  items: CartItem[]
  subtotal: number
  shipping: number
  discount: number
  total: number
  customerInfo: {
    name: string
    email: string
    phone: string
  }
  deliveryMethod: "delivery" | "pickup"
  address?: {
    street: string
    city: string
    province: string
    postalCode: string
  }
  paymentMethod: string
  createdAt: string
  status: string
}
