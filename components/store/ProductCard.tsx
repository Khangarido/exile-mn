'use client'

import { useState } from 'react'
import Link from 'next/link'
import Image from 'next/image'
import { Product } from '@/types'
import { formatPrice } from '@/lib/utils'

interface ProductCardProps {
  product: Product
}

export default function ProductCard({ product }: ProductCardProps) {
  const [hovered, setHovered] = useState(false)
  const primaryImage = product.images?.[0]
  const secondaryImage = product.images?.[1]

  return (
    <Link
      href={`/products/${product.slug}`}
      className="group block cursor-pointer"
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
    >
      {/* Зургийн контейнер — 3:4 portrait */}
      <div className="relative aspect-[3/4] overflow-hidden bg-muted">
        {primaryImage ? (
          <>
            <Image
              src={primaryImage}
              alt={product.name}
              fill
              className={`object-cover transition-all duration-500 ${
                hovered && secondaryImage ? 'opacity-0' : 'opacity-100'
              }`}
              sizes="(max-width: 768px) 50vw, (max-width: 1200px) 33vw, 25vw"
            />
            {secondaryImage && (
              <Image
                src={secondaryImage}
                alt={`${product.name} — нөгөө тал`}
                fill
                className={`object-cover absolute inset-0 transition-all duration-500 ${
                  hovered ? 'opacity-100' : 'opacity-0'
                }`}
                sizes="(max-width: 768px) 50vw, (max-width: 1200px) 33vw, 25vw"
              />
            )}
          </>
        ) : (
          <div className="w-full h-full bg-muted" />
        )}

        {/* Hover дээр хэмжээнүүд */}
        {hovered && product.sizes && product.sizes.length > 0 && (
          <div className="absolute bottom-0 left-0 right-0 bg-background/90 backdrop-blur-sm px-3 py-2 flex gap-2 flex-wrap">
            {product.sizes.map(size => (
              <span key={size} className="text-[10px] tracking-widest uppercase text-muted-foreground">
                {size}
              </span>
            ))}
          </div>
        )}

        {/* Харьцуулах үнэ badge */}
        {product.compare_price && product.compare_price > product.price && (
          <div className="absolute top-2 left-2 bg-foreground text-background text-[10px] px-2 py-0.5 tracking-widest uppercase">
            SALE
          </div>
        )}
      </div>

      {/* Мэдээлэл */}
      <div className="mt-3 space-y-1">
        <p className="text-sm font-medium tracking-wide">{product.name}</p>
        <div className="flex items-center gap-2">
          <span className="text-sm text-foreground">{formatPrice(product.price)}</span>
          {product.compare_price && product.compare_price > product.price && (
            <span className="text-xs text-muted-foreground line-through">
              {formatPrice(product.compare_price)}
            </span>
          )}
        </div>
      </div>
    </Link>
  )
}
