'use client'

import { useState, useEffect } from 'react'
import Image from 'next/image'
import { notFound } from 'next/navigation'
import { createClient } from '@/lib/supabase/client'
import SizeSelector from '@/components/store/SizeSelector'
import { Button } from '@/components/ui/button'
import { formatPrice } from '@/lib/utils'
import { useCart } from '@/hooks/useCart'
import { Product } from '@/types'

interface Props {
  params: { slug: string }
}

export default function ProductDetailPage({ params }: Props) {
  const [product, setProduct] = useState<Product | null>(null)
  const [loading, setLoading] = useState(true)
  const [selectedSize, setSelectedSize] = useState<string | null>(null)
  const [selectedImage, setSelectedImage] = useState(0)
  const [added, setAdded] = useState(false)
  const { addItem } = useCart()

  useEffect(() => {
    const fetch = async () => {
      const supabase = createClient()
      const { data } = await supabase
        .from('products')
        .select('*, categories(*)')
        .eq('slug', params.slug)
        .eq('is_published', true)
        .single()

      if (!data) {
        notFound()
        return
      }
      setProduct(data)
      setLoading(false)
    }
    fetch()
  }, [params.slug])

  const handleAddToCart = () => {
    if (!product || !selectedSize) return
    addItem(product, selectedSize)
    setAdded(true)
    setTimeout(() => setAdded(false), 2000)
  }

  if (loading || !product) {
    return (
      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
          <div className="aspect-[3/4] bg-muted animate-pulse" />
          <div className="space-y-4">
            <div className="h-6 bg-muted animate-pulse w-2/3" />
            <div className="h-4 bg-muted animate-pulse w-1/3" />
          </div>
        </div>
      </div>
    )
  }

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 py-12">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
        {/* Зургийн блок */}
        <div className="space-y-2">
          <div className="relative aspect-[3/4] bg-muted overflow-hidden">
            {product.images?.[selectedImage] && (
              <Image
                src={product.images[selectedImage]}
                alt={product.name}
                fill
                className="object-cover"
                priority
                sizes="(max-width: 768px) 100vw, 50vw"
              />
            )}
          </div>
          {product.images && product.images.length > 1 && (
            <div className="flex gap-2">
              {product.images.map((img, i) => (
                <button
                  key={i}
                  onClick={() => setSelectedImage(i)}
                  className={`relative w-16 h-20 bg-muted overflow-hidden border cursor-pointer ${
                    selectedImage === i ? 'border-foreground' : 'border-transparent'
                  }`}
                >
                  <Image src={img} alt="" fill className="object-cover" sizes="64px" />
                </button>
              ))}
            </div>
          )}
        </div>

        {/* Мэдээлэл */}
        <div className="space-y-6 md:py-4">
          {product.categories && (
            <p className="text-[10px] tracking-widest uppercase text-muted-foreground">
              {product.categories.name}
            </p>
          )}
          <h1 className="text-2xl font-medium">{product.name}</h1>

          <div className="flex items-center gap-3">
            <span className="text-xl">{formatPrice(product.price)}</span>
            {product.compare_price && product.compare_price > product.price && (
              <span className="text-sm text-muted-foreground line-through">
                {formatPrice(product.compare_price)}
              </span>
            )}
          </div>

          {product.description && (
            <p className="text-sm text-muted-foreground leading-relaxed">{product.description}</p>
          )}

          {/* Хэмжээ сонгох */}
          <div className="space-y-3">
            <p className="text-[10px] tracking-widest uppercase text-muted-foreground">
              Хэмжээ сонгоно уу {selectedSize && `— ${selectedSize}`}
            </p>
            <SizeSelector
              sizes={product.sizes}
              stock={product.stock}
              selected={selectedSize}
              onSelect={setSelectedSize}
            />
          </div>

          <Button
            size="lg"
            className="w-full tracking-widest uppercase"
            onClick={handleAddToCart}
            disabled={!selectedSize}
          >
            {added ? 'САГСАНД НЭМЭГДЛЭЭ ✓' : !selectedSize ? 'ХЭМЖЭЭ СОНГОНО УУ' : 'САГСАНД НЭМЭХ'}
          </Button>

          <p className="text-xs text-muted-foreground text-center">
            Улаанбаатарт 1-2 өдрийн дотор хүргэнэ
          </p>
        </div>
      </div>
    </div>
  )
}
