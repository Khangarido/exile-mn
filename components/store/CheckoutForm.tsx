'use client'

import { useState } from 'react'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { useRouter } from 'next/navigation'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Textarea } from '@/components/ui/textarea'
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select'
import { checkoutSchema, CheckoutFormData } from '@/lib/validations'
import { useCart } from '@/hooks/useCart'
import { formatPrice, generateOrderNumber } from '@/lib/utils'
import { createClient } from '@/lib/supabase/client'

const DISTRICTS = [
  'Баянзүрх',
  'Сүхбаатар',
  'Чингэлтэй',
  'Хан-Уул',
  'Баянгол',
  'Налайх',
  'Багануур',
  'Багахангай',
  'Сонгинохайрхан',
]

export default function CheckoutForm() {
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const router = useRouter()
  const { items, totalPrice, clearCart } = useCart()

  const {
    register,
    handleSubmit,
    setValue,
    formState: { errors },
  } = useForm<CheckoutFormData>({
    resolver: zodResolver(checkoutSchema),
    defaultValues: { city: 'Улаанбаатар' },
  })

  const onSubmit = async (data: CheckoutFormData) => {
    if (items.length === 0) return
    setLoading(true)
    setError(null)

    try {
      const supabase = createClient()
      const subtotal = totalPrice()
      const shippingFee = 5000
      const total = subtotal + shippingFee

      // Захиалга үүсгэх
      const { data: order, error: orderError } = await supabase
        .from('orders')
        .insert({
          order_number: generateOrderNumber(),
          subtotal,
          shipping_fee: shippingFee,
          total,
          shipping_address: {
            city: data.city,
            district: data.district,
            street: data.street,
            apartment: data.apartment,
          },
          customer_name: data.customer_name,
          customer_phone: data.customer_phone,
          customer_email: data.customer_email || null,
          notes: data.notes || null,
        })
        .select()
        .single()

      if (orderError) throw orderError

      // Захиалгын барааг оруулах
      await supabase.from('order_items').insert(
        items.map(item => ({
          order_id: order.id,
          product_id: item.product.id,
          product_name: item.product.name,
          product_image: item.product.images?.[0] || null,
          size: item.size,
          quantity: item.quantity,
          unit_price: item.product.price,
          total_price: item.product.price * item.quantity,
        }))
      )

      // byl.mn төлбөр эхлүүлэх
      const paymentRes = await fetch('/api/payment', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ orderId: order.id }),
      })

      const paymentData = await paymentRes.json()

      if (!paymentRes.ok) throw new Error('Төлбөр эхлүүлэхэд алдаа гарлаа')

      clearCart()
      // byl.mn төлбөрийн хуудас руу шилжүүлэх
      window.location.href = paymentData.paymentUrl

    } catch {
      setError('Алдаа гарлаа. Дахин оролдоно уу.')
      setLoading(false)
    }
  }

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
      {/* Хувийн мэдээлэл */}
      <div className="space-y-4">
        <h2 className="text-xs tracking-widest uppercase text-muted-foreground">Хувийн мэдээлэл</h2>

        <div className="space-y-2">
          <Label htmlFor="customer_name">Нэр *</Label>
          <Input
            id="customer_name"
            placeholder="Овог нэр"
            {...register('customer_name')}
          />
          {errors.customer_name && (
            <p className="text-xs text-destructive">{errors.customer_name.message}</p>
          )}
        </div>

        <div className="space-y-2">
          <Label htmlFor="customer_phone">Утасны дугаар *</Label>
          <Input
            id="customer_phone"
            placeholder="99999999"
            maxLength={8}
            {...register('customer_phone')}
          />
          {errors.customer_phone && (
            <p className="text-xs text-destructive">{errors.customer_phone.message}</p>
          )}
        </div>

        <div className="space-y-2">
          <Label htmlFor="customer_email">Имэйл</Label>
          <Input
            id="customer_email"
            type="email"
            placeholder="example@email.com"
            {...register('customer_email')}
          />
          {errors.customer_email && (
            <p className="text-xs text-destructive">{errors.customer_email.message}</p>
          )}
        </div>
      </div>

      {/* Хүргэлтийн хаяг */}
      <div className="space-y-4">
        <h2 className="text-xs tracking-widest uppercase text-muted-foreground">Хүргэлтийн хаяг</h2>

        <div className="space-y-2">
          <Label>Хот</Label>
          <Input value="Улаанбаатар" readOnly className="opacity-60" />
        </div>

        <div className="space-y-2">
          <Label>Дүүрэг *</Label>
          <Select onValueChange={val => setValue('district', val)}>
            <SelectTrigger>
              <SelectValue placeholder="Дүүрэг сонгоно уу" />
            </SelectTrigger>
            <SelectContent>
              {DISTRICTS.map(d => (
                <SelectItem key={d} value={d}>{d}</SelectItem>
              ))}
            </SelectContent>
          </Select>
          {errors.district && (
            <p className="text-xs text-destructive">{errors.district.message}</p>
          )}
        </div>

        <div className="space-y-2">
          <Label htmlFor="street">Дэлгэрэнгүй хаяг *</Label>
          <Input
            id="street"
            placeholder="Гудамж, тоот, байр"
            {...register('street')}
          />
          {errors.street && (
            <p className="text-xs text-destructive">{errors.street.message}</p>
          )}
        </div>

        <div className="space-y-2">
          <Label htmlFor="apartment">Орц, давхар</Label>
          <Input
            id="apartment"
            placeholder="Орц 3, 4 давхар"
            {...register('apartment')}
          />
        </div>

        <div className="space-y-2">
          <Label htmlFor="notes">Нэмэлт тайлбар</Label>
          <Textarea
            id="notes"
            placeholder="Захиалгатай холбоотой тайлбар"
            {...register('notes')}
          />
        </div>
      </div>

      {/* Захиалгын дүн */}
      <div className="space-y-3 border-t border-border pt-6">
        <div className="flex justify-between text-sm">
          <span className="text-muted-foreground">Бараа</span>
          <span>{formatPrice(totalPrice())}</span>
        </div>
        <div className="flex justify-between text-sm">
          <span className="text-muted-foreground">Хүргэлт</span>
          <span>{formatPrice(5000)}</span>
        </div>
        <div className="flex justify-between text-sm font-medium">
          <span>Нийт</span>
          <span>{formatPrice(totalPrice() + 5000)}</span>
        </div>
      </div>

      {error && (
        <p className="text-sm text-destructive text-center">{error}</p>
      )}

      <Button
        type="submit"
        className="w-full tracking-widest uppercase"
        size="lg"
        disabled={loading}
      >
        {loading ? 'УНШИЖ БАЙНА...' : 'ТӨЛБӨР ХИЙХ'}
      </Button>
    </form>
  )
}
