import { createClient } from '@/lib/supabase/server'
import OrderTable from '@/components/admin/OrderTable'

export const metadata = { title: 'Захиалгууд' }

export default async function AdminOrdersPage() {
  const supabase = await createClient()
  const { data: orders } = await supabase
    .from('orders')
    .select('*, order_items(*)')
    .order('created_at', { ascending: false })

  return (
    <div className="space-y-6">
      <h1 className="text-xs tracking-[0.4em] uppercase text-muted-foreground">Захиалгууд</h1>
      <div className="border border-border">
        <OrderTable orders={orders ?? []} />
      </div>
    </div>
  )
}
