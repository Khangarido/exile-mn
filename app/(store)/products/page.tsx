import { createClient } from '@/lib/supabase/server'
import ProductGrid from '@/components/store/ProductGrid'

interface Props {
  searchParams: { category?: string; sort?: string }
}

export const metadata = { title: 'Бүтээгдэхүүн' }

export default async function ProductsPage({ searchParams }: Props) {
  const supabase = await createClient()

  let query = supabase
    .from('products')
    .select('*, categories(*)')
    .eq('is_published', true)

  if (searchParams.category) {
    query = query.eq('category_id', searchParams.category)
  }

  if (searchParams.sort === 'price_asc') {
    query = query.order('price', { ascending: true })
  } else if (searchParams.sort === 'price_desc') {
    query = query.order('price', { ascending: false })
  } else {
    query = query.order('created_at', { ascending: false })
  }

  const { data: products } = await query

  const { data: categories } = await supabase.from('categories').select('*').order('name')

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 py-12">
      {/* Гарчиг */}
      <div className="mb-10">
        <h1 className="text-xs tracking-[0.4em] uppercase text-muted-foreground">Бүтээгдэхүүн</h1>
      </div>

      {/* Шүүлтүүр */}
      {categories && categories.length > 0 && (
        <div className="flex flex-wrap gap-2 mb-10">
          <a
            href="/products"
            className={`text-[10px] tracking-widest uppercase px-4 py-2 border transition-colors ${
              !searchParams.category ? 'border-foreground bg-foreground text-background' : 'border-border hover:border-foreground'
            }`}
          >
            БҮГД
          </a>
          {categories.map(cat => (
            <a
              key={cat.id}
              href={`/products?category=${cat.id}`}
              className={`text-[10px] tracking-widest uppercase px-4 py-2 border transition-colors ${
                searchParams.category === cat.id ? 'border-foreground bg-foreground text-background' : 'border-border hover:border-foreground'
              }`}
            >
              {cat.name.toUpperCase()}
            </a>
          ))}
        </div>
      )}

      <ProductGrid products={products ?? []} />
    </div>
  )
}
