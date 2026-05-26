'use client'

import { cn } from '@/lib/utils'

const ALL_SIZES = ['XS', 'S', 'M', 'L', 'XL', 'XXL']

interface SizeSelectorProps {
  sizes: string[]
  stock: Record<string, number>
  selected: string | null
  onSelect: (size: string) => void
}

export default function SizeSelector({ sizes, stock, selected, onSelect }: SizeSelectorProps) {
  return (
    <div className="flex flex-wrap gap-2">
      {ALL_SIZES.map(size => {
        const available = sizes.includes(size)
        const inStock = available && (stock[size] ?? 0) > 0

        return (
          <button
            key={size}
            disabled={!inStock}
            onClick={() => inStock && onSelect(size)}
            className={cn(
              'h-10 min-w-[3rem] px-3 text-xs tracking-widest uppercase border transition-colors cursor-pointer',
              selected === size
                ? 'bg-foreground text-background border-foreground'
                : inStock
                ? 'border-border text-foreground hover:border-foreground'
                : 'border-border text-muted-foreground line-through cursor-not-allowed opacity-40'
            )}
          >
            {size}
          </button>
        )
      })}
    </div>
  )
}
