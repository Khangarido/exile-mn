'use client'

import Link from 'next/link'
import { Order } from '@/types'
import { Badge } from '@/components/ui/badge'
import { formatPrice, formatDate } from '@/lib/utils'

const STATUS_LABELS: Record<string, string> = {
  pending: 'Хүлээгдэж буй',
  processing: 'Боловсруулж буй',
  shipped: 'Илгээсэн',
  delivered: 'Хүргэсэн',
  cancelled: 'Цуцалсан',
}

interface OrderTableProps {
  orders: Order[]
}

export default function OrderTable({ orders }: OrderTableProps) {
  if (orders.length === 0) {
    return (
      <div className="text-center py-12 text-sm text-muted-foreground">
        Захиалга байхгүй байна
      </div>
    )
  }

  return (
    <div className="overflow-x-auto">
      <table className="w-full text-sm">
        <thead>
          <tr className="border-b border-border">
            <th className="text-left py-3 px-4 text-[10px] tracking-widest uppercase text-muted-foreground font-normal">Захиалга №</th>
            <th className="text-left py-3 px-4 text-[10px] tracking-widest uppercase text-muted-foreground font-normal">Харилцагч</th>
            <th className="text-left py-3 px-4 text-[10px] tracking-widest uppercase text-muted-foreground font-normal">Огноо</th>
            <th className="text-left py-3 px-4 text-[10px] tracking-widest uppercase text-muted-foreground font-normal">Дүн</th>
            <th className="text-left py-3 px-4 text-[10px] tracking-widest uppercase text-muted-foreground font-normal">Статус</th>
            <th className="text-left py-3 px-4 text-[10px] tracking-widest uppercase text-muted-foreground font-normal">Төлбөр</th>
          </tr>
        </thead>
        <tbody>
          {orders.map(order => (
            <tr key={order.id} className="border-b border-border hover:bg-muted/50 transition-colors">
              <td className="py-3 px-4">
                <Link
                  href={`/admin/orders/${order.id}`}
                  className="font-mono text-xs hover:text-muted-foreground transition-colors"
                >
                  #{order.order_number}
                </Link>
              </td>
              <td className="py-3 px-4">
                <div>
                  <p className="font-medium">{order.customer_name}</p>
                  <p className="text-xs text-muted-foreground">{order.customer_phone}</p>
                </div>
              </td>
              <td className="py-3 px-4 text-muted-foreground text-xs">
                {formatDate(order.created_at)}
              </td>
              <td className="py-3 px-4 font-medium">
                {formatPrice(order.total)}
              </td>
              <td className="py-3 px-4">
                <Badge variant={order.status as 'pending' | 'processing' | 'shipped' | 'delivered' | 'cancelled'}>
                  {STATUS_LABELS[order.status] ?? order.status}
                </Badge>
              </td>
              <td className="py-3 px-4">
                <Badge variant={order.payment_status === 'paid' ? 'paid' : 'unpaid'}>
                  {order.payment_status === 'paid' ? 'Төлсөн' : 'Төлөөгүй'}
                </Badge>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}
