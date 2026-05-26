'use client'

import { useState } from 'react'
import Link from 'next/link'
import Image from 'next/image'
import { Pencil, Trash2 } from 'lucide-react'
import { Product } from '@/types'
import { Badge } from '@/components/ui/badge'
import { formatPrice } from '@/lib/utils'
import { createClient } from '@/lib/supabase/client'

interface ProductTableProps {
  products: Product[]
  onRefresh: () => void
}

export default function ProductTable({ products, onRefresh }: ProductTableProps) {
  const [deleting, setDeleting] = useState<string | null>(null)

  const handleDelete = async (id: string) => {
    if (!confirm('Бүтээгдэхүүнийг устгахдаа итгэлтэй байна уу?')) return
    setDeleting(id)
    const supabase = createClient()
    await supabase.from('products').delete().eq('id', id)
    setDeleting(null)
    onRefresh()
  }

  if (products.length === 0) {
    return (
      <div className="text-center py-12 text-sm text-muted-foreground">
        Бүтээгдэхүүн байхгүй байна
      </div>
    )
  }

  return (
    <div className="overflow-x-auto">
      <table className="w-full text-sm">
        <thead>
          <tr className="border-b border-border">
            <th className="text-left py-3 px-4 text-[10px] tracking-widest uppercase text-muted-foreground font-normal w-16">Зураг</th>
            <th className="text-left py-3 px-4 text-[10px] tracking-widest uppercase text-muted-foreground font-normal">Нэр</th>
            <th className="text-left py-3 px-4 text-[10px] tracking-widest uppercase text-muted-foreground font-normal">Үнэ</th>
            <th className="text-left py-3 px-4 text-[10px] tracking-widest uppercase text-muted-foreground font-normal">Статус</th>
            <th className="text-right py-3 px-4 text-[10px] tracking-widest uppercase text-muted-foreground font-normal">Үйлдэл</th>
          </tr>
        </thead>
        <tbody>
          {products.map(product => (
            <tr key={product.id} className="border-b border-border hover:bg-muted/50 transition-colors">
              <td className="py-3 px-4">
                <div className="w-12 h-16 bg-background overflow-hidden shrink-0">
                  {product.images?.[0] ? (
                    <Image
                      src={product.images[0]}
                      alt={product.name}
                      width={48}
                      height={64}
                      className="object-cover w-full h-full"
                    />
                  ) : (
                    <div className="w-full h-full bg-muted" />
                  )}
                </div>
              </td>
              <td className="py-3 px-4">
                <p className="font-medium">{product.name}</p>
                <p className="text-xs text-muted-foreground font-mono">{product.slug}</p>
              </td>
              <td className="py-3 px-4">
                <p className="font-medium">{formatPrice(product.price)}</p>
                {product.compare_price && (
                  <p className="text-xs text-muted-foreground line-through">
                    {formatPrice(product.compare_price)}
                  </p>
                )}
              </td>
              <td className="py-3 px-4">
                <Badge variant={product.is_active ? 'default' : 'secondary'}>
                  {product.is_active ? 'Идэвхтэй' : 'Нуусан'}
                </Badge>
              </td>
              <td className="py-3 px-4">
                <div className="flex items-center justify-end gap-2">
                  <Link
                    href={`/admin/products/${product.id}`}
                    className="p-2 text-muted-foreground hover:text-foreground transition-colors"
                  >
                    <Pencil className="h-4 w-4" />
                  </Link>
                  <button
                    onClick={() => handleDelete(product.id)}
                    disabled={deleting === product.id}
                    className="p-2 text-muted-foreground hover:text-destructive transition-colors disabled:opacity-50 cursor-pointer"
                  >
                    <Trash2 className="h-4 w-4" />
                  </button>
                </div>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}
