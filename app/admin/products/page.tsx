import Link from 'next/link'
import { Plus } from 'lucide-react'
import { createClient } from '@/lib/supabase/server'
import ProductTable from '@/components/admin/ProductTable'
import { Button } from '@/components/ui/button'

export const metadata = { title: 'Бүтээгдэхүүн' }

export default async function AdminProductsPage() {
  const supabase = await createClient()
  const { data: products } = await supabase
    .from('products')
    .select('*, categories(*)')
    .order('created_at', { ascending: false })

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h1 className="text-xs tracking-[0.4em] uppercase text-muted-foreground">Бүтээгдэхүүн</h1>
        <Button asChild size="sm" className="gap-2 tracking-widest uppercase text-xs">
          <Link href="/admin/products/new">
            <Plus className="h-3.5 w-3.5" />
            НЭМЭХ
          </Link>
        </Button>
      </div>
      <div className="border border-border">
        <ProductTable products={products ?? []} onRefresh={() => {}} />
      </div>
    </div>
  )
}
