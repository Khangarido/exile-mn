'use client'

import Image from 'next/image'
import { Minus, Plus, X } from 'lucide-react'
import { useCart } from '@/hooks/useCart'
import { formatPrice } from '@/lib/utils'
import { Product } from '@/types'

type CartItemType = {
  product: Product
  size: string
  quantity: number
}

export default function CartItemComponent({ item }: { item: CartItemType }) {
  const { updateQuantity, removeItem } = useCart()
  const image = item.product.images?.[0]

  return (
    <div className="flex gap-4 py-5">
      {/* Зураг */}
      <div className="relative w-20 h-28 bg-muted shrink-0 overflow-hidden">
        {image ? (
          <Image
            src={image}
            alt={item.product.name}
            fill
            className="object-cover"
            sizes="80px"
          />
        ) : (
          <div className="w-full h-full bg-muted" />
        )}
      </div>

      {/* Мэдээлэл */}
      <div className="flex-1 min-w-0">
        <div className="flex justify-between items-start gap-2">
          <div>
            <p className="text-sm font-medium truncate">{item.product.name}</p>
            <p className="text-xs text-muted-foreground mt-0.5">Хэмжээ: {item.size}</p>
          </div>
          {/* Устгах товч */}
          <button
            onClick={() => removeItem(item.product.id, item.size)}
            className="text-muted-foreground hover:text-foreground transition-colors shrink-0 cursor-pointer"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <div className="flex items-center justify-between mt-3">
          {/* Тоо хэмжээ */}
          <div className="flex items-center border border-border">
            <button
              onClick={() => updateQuantity(item.product.id, item.size, item.quantity - 1)}
              className="h-7 w-7 flex items-center justify-center text-muted-foreground hover:text-foreground transition-colors cursor-pointer"
            >
              <Minus className="h-3 w-3" />
            </button>
            <span className="h-7 w-8 flex items-center justify-center text-sm">
              {item.quantity}
            </span>
            <button
              onClick={() => updateQuantity(item.product.id, item.size, item.quantity + 1)}
              className="h-7 w-7 flex items-center justify-center text-muted-foreground hover:text-foreground transition-colors cursor-pointer"
            >
              <Plus className="h-3 w-3" />
            </button>
          </div>

          <span className="text-sm font-medium">
            {formatPrice(item.product.price * item.quantity)}
          </span>
        </div>
      </div>
    </div>
  )
}
