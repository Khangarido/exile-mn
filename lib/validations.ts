import { z } from 'zod'

// Монгол утасны дугаар шалгах
const phoneRegex = /^[0-9]{8}$/

// Checkout form шалгалт
export const checkoutSchema = z.object({
  customer_name: z.string().min(2, 'Нэр хамгийн багадаа 2 тэмдэгт байна'),
  customer_phone: z.string().regex(phoneRegex, 'Утасны дугаар 8 оронтой байна'),
  customer_email: z.string().email('Имэйл хаяг буруу байна').optional().or(z.literal('')),
  city: z.string().min(1, 'Хот сонгоно уу'),
  district: z.string().min(1, 'Дүүрэг сонгоно уу'),
  street: z.string().min(5, 'Хаяг хамгийн багадаа 5 тэмдэгт байна'),
  apartment: z.string().optional(),
  notes: z.string().optional(),
})

export type CheckoutFormData = z.infer<typeof checkoutSchema>

// Бүтээгдэхүүн нэмэх/засварлах form шалгалт
export const productSchema = z.object({
  name: z.string().min(2, 'Нэр хамгийн багадаа 2 тэмдэгт байна'),
  slug: z.string().min(2, 'Slug хамгийн багадаа 2 тэмдэгт байна'),
  description: z.string().optional(),
  price: z.number().positive('Үнэ 0-с их байна'),
  compare_price: z.number().positive('Харьцуулах үнэ 0-с их байна').optional().nullable(),
  category_id: z.string().uuid('Категори сонгоно уу').optional().nullable(),
  sizes: z.array(z.string()).min(1, 'Хамгийн багадаа 1 хэмжээ сонгоно уу'),
  is_published: z.boolean().default(false),
  is_featured: z.boolean().default(false),
})

export type ProductFormData = z.infer<typeof productSchema>

// Хэрэглэгч бүртгүүлэх form шалгалт
export const registerSchema = z.object({
  full_name: z.string().min(2, 'Нэр хамгийн багадаа 2 тэмдэгт байна'),
  email: z.string().email('Имэйл хаяг буруу байна'),
  password: z.string().min(6, 'Нууц үг хамгийн багадаа 6 тэмдэгт байна'),
})

export type RegisterFormData = z.infer<typeof registerSchema>

// Нэвтрэх form шалгалт
export const loginSchema = z.object({
  email: z.string().email('Имэйл хаяг буруу байна'),
  password: z.string().min(1, 'Нууц үг оруулна уу'),
})

export type LoginFormData = z.infer<typeof loginSchema>
