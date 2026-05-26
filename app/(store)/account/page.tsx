import { redirect } from 'next/navigation'
import Link from 'next/link'
import { createClient } from '@/lib/supabase/server'
import { Badge } from '@/components/ui/badge'
import { formatPrice, formatDate } from '@/lib/utils'

export const metadata = { title: 'Миний захиалгууд' }

const STATUS_LABELS: Record<string, string> = {
  pending: 'Хүлээгдэж буй',
  processing: 'Боловсруулж буй',
  shipped: 'Илгээсэн',
  delivered: 'Хүргэсэн',
  cancelled: 'Цуцалсан',
}

export default async function AccountPage() {
  const supabase = await createClient()
  const { data: { user } } = await supabase.auth.getUser()

  if (!user) redirect('/auth/login')

  const { data: orders } = await supabase
    .from('orders')
    .select('*, order_items(*)')
    .eq('user_id', user.id)
    .order('created_at', { ascending: false })

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 py-12">
      <h1 className="text-xs tracking-[0.4em] uppercase text-muted-foreground mb-10">
        Миний захиалгууд
      </h1>

      {!orders || orders.length === 0 ? (
        <div className="text-center py-20">
          <p className="text-sm text-muted-foreground mb-6">Захиалга байхгүй байна</p>
          <Link
            href="/products"
            className="text-xs tracking-widest uppercase border border-border px-6 py-3 hover:border-foreground transition-colors"
          >
            ДЭЛГҮҮР ҮЗЭХ
          </Link>
        </div>
      ) : (
        <div className="space-y-4">
          {orders.map(order => (
            <div key={order.id} className="border border-border p-6">
              <div className="flex flex-wrap items-start justify-between gap-4 mb-4">
                <div>
                  <p className="font-mono text-xs text-muted-foreground">#{order.order_number}</p>
                  <p className="text-xs text-muted-foreground mt-1">{formatDate(order.created_at)}</p>
                </div>
                <div className="flex gap-2">
                  <Badge>{STATUS_LABELS[order.status] ?? order.status}</Badge>
                  <Badge variant={order.payment_status === 'paid' ? 'default' : 'secondary'}>
                    {order.payment_status === 'paid' ? 'Төлсөн' : 'Төлөөгүй'}
                  </Badge>
                </div>
              </div>
              <div className="space-y-2">
                {order.order_items?.map((item: { id: string; product_name: string; size: string; quantity: number; total_price: number }) => (
                  <div key={item.id} className="flex justify-between text-sm">
                    <span className="text-muted-foreground">
                      {item.product_name} — {item.size} × {item.quantity}
                    </span>
                    <span>{formatPrice(item.total_price)}</span>
                  </div>
                ))}
              </div>
              <div className="flex justify-between mt-4 pt-4 border-t border-border text-sm font-medium">
                <span>Нийт</span>
                <span>{formatPrice(order.total)}</span>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  )
}
