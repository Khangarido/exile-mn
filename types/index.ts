// Бүтээгдэхүүний төрлүүд
export type Category = {
  id: string
  name: string
  slug: string
  description: string | null
  created_at: string
}

export type Product = {
  id: string
  name: string
  slug: string
  description: string | null
  price: number
  compare_price: number | null
  category_id: string | null
  images: string[]
  sizes: string[]
  stock: Record<string, number>
  is_published: boolean
  is_active: boolean
  is_featured: boolean
  created_at: string
  updated_at: string
  categories?: Category
}

// Захиалгын статус
export type OrderStatus = 'pending' | 'paid' | 'processing' | 'shipped' | 'delivered' | 'cancelled'
export type PaymentStatus = 'unpaid' | 'paid' | 'refunded'

export type OrderItem = {
  id: string
  order_id: string
  product_id: string | null
  product_name: string
  product_image: string | null
  size: string
  quantity: number
  unit_price: number
  total_price: number
}

export type ShippingAddress = {
  city: string
  district: string
  street: string
  apartment?: string
}

export type Order = {
  id: string
  order_number: string
  user_id: string | null
  status: OrderStatus
  payment_status: PaymentStatus
  payment_invoice_id: string | null
  subtotal: number
  shipping_fee: number
  total: number
  shipping_address: ShippingAddress
  customer_name: string
  customer_phone: string
  customer_email: string | null
  notes: string | null
  created_at: string
  updated_at: string
  order_items?: OrderItem[]
}

export type Profile = {
  id: string
  full_name: string | null
  phone: string | null
  address: ShippingAddress | null
  role: 'customer' | 'admin'
  created_at: string
}

// Сагсны item
export type CartItem = {
  id: string
  product: Product
  size: string
  quantity: number
}
