import { LucideIcon } from 'lucide-react'
import { formatPrice } from '@/lib/utils'

interface StatsCardProps {
  title: string
  value: number
  isCurrency?: boolean
  change?: number
  icon: LucideIcon
}

export default function StatsCard({ title, value, isCurrency, change, icon: Icon }: StatsCardProps) {
  return (
    <div className="bg-muted border border-border p-6">
      <div className="flex items-start justify-between">
        <div>
          <p className="text-[10px] tracking-widest uppercase text-muted-foreground">{title}</p>
          <p className="text-2xl font-medium mt-2">
            {isCurrency ? formatPrice(value) : value.toLocaleString()}
          </p>
          {change !== undefined && (
            <p className={`text-xs mt-1 ${change >= 0 ? 'text-green-400' : 'text-red-400'}`}>
              {change >= 0 ? '+' : ''}{change}% өмнөх сараас
            </p>
          )}
        </div>
        <div className="bg-background p-2.5">
          <Icon className="h-5 w-5 text-muted-foreground" />
        </div>
      </div>
    </div>
  )
}
