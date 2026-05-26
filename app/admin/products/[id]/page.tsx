import { notFound } from 'next/navigation'
import { createClient } from '@/lib/supabase/server'
import ProductForm from '@/components/admin/ProductForm'

interface Props {
  params: { id: string }
}

export const metadata = { title: 'Бүтээгдэхүүн засах' }

export default async function EditProductPage({ params }: Props) {
  const supabase = await createClient()

  const [{ data: product }, { data: categories }] = await Promise.all([
    supabase.from('products').select('*').eq('id', params.id).single(),
    supabase.from('categories').select('*').order('name'),
  ])

  if (!product) notFound()

  return (
    <div className="space-y-6">
      <h1 className="text-xs tracking-[0.4em] uppercase text-muted-foreground">
        Бүтээгдэхүүн засах
      </h1>
      <ProductForm product={product} categories={categories ?? []} />
    </div>
  )
}
