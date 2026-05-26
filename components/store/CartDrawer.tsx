'use client'

import Link from 'next/link'
import { ShoppingBag } from 'lucide-react'
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
} from '@/components/ui/sheet'
import { Button } from '@/components/ui/button'
import { Separator } from '@/components/ui/separator'
import { useCart } from '@/hooks/useCart'
import { formatPrice } from '@/lib/utils'
import CartItemComponent from './CartItem'

interface CartDrawerProps {
  open: boolean
  onClose: () => void
}

export default function CartDrawer({ open, onClose }: CartDrawerProps) {
  const { items, totalPrice } = useCart()

  return (
    <Sheet open={open} onOpenChange={onClose}>
      <SheetContent side="right" className="w-full sm:max-w-md flex flex-col">
        <SheetHeader className="pb-4">
          <SheetTitle className="flex items-center gap-2 text-sm tracking-widest uppercase">
            <ShoppingBag className="h-4 w-4" />
            САГС {items.length > 0 && `(${items.length})`}
          </SheetTitle>
        </SheetHeader>

        {items.length === 0 ? (
          // Сагс хоосон байх үед
          <div className="flex-1 flex flex-col items-center justify-center gap-4 text-center">
            <ShoppingBag className="h-12 w-12 text-muted-foreground" />
            <p className="text-sm text-muted-foreground">Сагс хоосон байна</p>
            <Button variant="outline" size="sm" asChild onClick={onClose}>
              <Link href="/products">Худалдаа хийх</Link>
            </Button>
          </div>
        ) : (
          <>
            {/* Барааны жагсаалт */}
            <div className="flex-1 overflow-y-auto -mx-6 px-6 space-y-0">
              {items.map((item, idx) => (
                <div key={`${item.product.id}-${item.size}`}>
                  <CartItemComponent item={item} />
                  {idx < items.length - 1 && <Separator />}
                </div>
              ))}
            </div>

            {/* Нийт дүн болон checkout */}
            <div className="pt-6 space-y-4 border-t border-border">
              <div className="flex justify-between text-sm">
                <span className="text-muted-foreground tracking-wider uppercase text-xs">Нийт дүн</span>
                <span className="font-medium">{formatPrice(totalPrice())}</span>
              </div>
              <p className="text-xs text-muted-foreground">Хүргэлтийн зардал захиалгад нэмэгдэнэ</p>
              <Button className="w-full tracking-widest uppercase" asChild onClick={onClose}>
                <Link href="/checkout">ТӨЛБӨР ХИЙХ</Link>
              </Button>
            </div>
          </>
        )}
      </SheetContent>
    </Sheet>
  )
}
