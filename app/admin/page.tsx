import { ShoppingBag, Package, Users, TrendingUp } from 'lucide-react'
import { createClient } from '@/lib/supabase/server'
import StatsCard from '@/components/admin/StatsCard'
import OrderTable from '@/components/admin/OrderTable'

export const metadata = { title: 'Хянах самбар' }

export default async function AdminDashboard() {
  const supabase = await createClient()

  const [
    { count: orderCount },
    { count: productCount },
    { count: customerCount },
    { data: recentOrders },
    { data: revenueData },
  ] = await Promise.all([
    supabase.from('orders').select('*', { count: 'exact', head: true }),
    supabase.from('products').select('*', { count: 'exact', head: true }),
    supabase.from('profiles').select('*', { count: 'exact', head: true }).eq('role', 'customer'),
    supabase.from('orders').select('*, order_items(*)').order('created_at', { ascending: false }).limit(5),
    supabase.from('orders').select('total').eq('payment_status', 'paid'),
  ])

  const totalRevenue = revenueData?.reduce((sum, o) => sum + o.total, 0) ?? 0

  return (
    <div className="space-y-8">
      <h1 className="text-xs tracking-[0.4em] uppercase text-muted-foreground">Хянах самбар</h1>

      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4">
        <StatsCard title="Нийт орлого" value={totalRevenue} isCurrency icon={TrendingUp} />
        <StatsCard title="Захиалга" value={orderCount ?? 0} icon={ShoppingBag} />
        <StatsCard title="Бүтээгдэхүүн" value={productCount ?? 0} icon={Package} />
        <StatsCard title="Харилцагч" value={customerCount ?? 0} icon={Users} />
      </div>

      <div>
        <h2 className="text-[10px] tracking-widest uppercase text-muted-foreground mb-4">
          Сүүлийн захиалгууд
        </h2>
        <div className="border border-border">
          <OrderTable orders={recentOrders ?? []} />
        </div>
      </div>
    </div>
  )
}
