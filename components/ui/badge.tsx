import * as React from 'react'
import { cva, type VariantProps } from 'class-variance-authority'
import { cn } from '@/lib/utils'

const badgeVariants = cva(
  'inline-flex items-center border px-2 py-0.5 text-xs font-medium tracking-wider uppercase transition-colors',
  {
    variants: {
      variant: {
        default: 'border-transparent bg-foreground text-background',
        secondary: 'border-transparent bg-muted text-muted-foreground',
        destructive: 'border-transparent bg-destructive text-destructive-foreground',
        outline: 'border-border text-foreground',
        pending: 'border-transparent bg-yellow-500/20 text-yellow-400',
        processing: 'border-transparent bg-blue-500/20 text-blue-400',
        shipped: 'border-transparent bg-purple-500/20 text-purple-400',
        delivered: 'border-transparent bg-green-500/20 text-green-400',
        cancelled: 'border-transparent bg-red-500/20 text-red-400',
        paid: 'border-transparent bg-green-500/20 text-green-400',
        unpaid: 'border-transparent bg-yellow-500/20 text-yellow-400',
      },
    },
    defaultVariants: {
      variant: 'default',
    },
  }
)

export interface BadgeProps
  extends React.HTMLAttributes<HTMLDivElement>,
    VariantProps<typeof badgeVariants> {}

function Badge({ className, variant, ...props }: BadgeProps) {
  return <div className={cn(badgeVariants({ variant }), className)} {...props} />
}

export { Badge, badgeVariants }
