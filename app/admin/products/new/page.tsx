import { createClient } from '@/lib/supabase/server'
import ProductForm from '@/components/admin/ProductForm'

export const metadata = { title: 'Бүтээгдэхүүн нэмэх' }

export default async function NewProductPage() {
  const supabase = await createClient()
  const { data: categories } = await supabase.from('categories').select('*').order('name')

  return (
    <div className="space-y-6">
      <h1 className="text-xs tracking-[0.4em] uppercase text-muted-foreground">
        Бүтээгдэхүүн нэмэх
      </h1>
      <ProductForm categories={categories ?? []} />
    </div>
  )
}
