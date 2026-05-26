import Link from 'next/link'
import { createClient } from '@/lib/supabase/server'
import ProductGrid from '@/components/store/ProductGrid'
import { Button } from '@/components/ui/button'

export default async function HomePage() {
  const supabase = await createClient()

  // Онцлох бүтээгдэхүүнүүд татах
  const { data: featured } = await supabase
    .from('products')
    .select('*, categories(*)')
    .eq('is_published', true)
    .eq('is_featured', true)
    .order('created_at', { ascending: false })
    .limit(4)

  // Шинэ бүтээгдэхүүнүүд татах
  const { data: newArrivals } = await supabase
    .from('products')
    .select('*, categories(*)')
    .eq('is_published', true)
    .order('created_at', { ascending: false })
    .limit(8)

  return (
    <>
      {/* Hero section */}
      <section className="relative h-screen flex items-end pb-20 px-4 sm:px-6">
        <div
          className="absolute inset-0 bg-gradient-to-b from-transparent to-background/80 z-10"
        />
        <div
          className="absolute inset-0 bg-muted"
          style={{ backgroundImage: 'url(/hero-bg.jpg)', backgroundSize: 'cover', backgroundPosition: 'center' }}
        />
        <div className="relative z-20 max-w-7xl mx-auto w-full">
          <p className="text-[10px] tracking-[0.5em] uppercase text-muted-foreground mb-4">
            Монгол. Загвар. Дурсамж.
          </p>
          <h1 className="text-5xl sm:text-7xl md:text-9xl font-bold tracking-tight leading-none mb-8">
            EXILE
          </h1>
          <div className="flex gap-4">
            <Button asChild size="lg" className="tracking-widest uppercase">
              <Link href="/products">ЦУГЛУУЛГА</Link>
            </Button>
            <Button asChild variant="outline" size="lg" className="tracking-widest uppercase">
              <Link href="/collections/about">ТУХАЙ</Link>
            </Button>
          </div>
        </div>
      </section>

      {/* Онцлох бүтээгдэхүүн */}
      {featured && featured.length > 0 && (
        <section className="max-w-7xl mx-auto px-4 sm:px-6 py-20">
          <div className="flex items-end justify-between mb-10">
            <h2 className="text-xs tracking-[0.4em] uppercase text-muted-foreground">Онцлох бүтээгдэхүүн</h2>
            <Link href="/products" className="text-xs tracking-widest uppercase hover:text-muted-foreground transition-colors">
              Бүгдийг харах →
            </Link>
          </div>
          <ProductGrid products={featured} />
        </section>
      )}

      {/* Editorial banner */}
      <section className="relative h-96 sm:h-[600px] overflow-hidden">
        <div className="absolute inset-0 bg-muted" />
        <div className="absolute inset-0 flex flex-col items-center justify-center text-center z-10 px-4">
          <p className="text-[10px] tracking-[0.5em] uppercase text-muted-foreground mb-4">2025 намрын цуглуулга</p>
          <h2 className="text-4xl sm:text-6xl font-bold tracking-tight mb-6">ЧОНО ШИГ ЗОРИМОГ</h2>
          <Button asChild variant="outline" className="tracking-widest uppercase">
            <Link href="/collections/new">ШИНЭ ЦУГЛУУЛГА</Link>
          </Button>
        </div>
      </section>

      {/* Шинэ ирэлт */}
      {newArrivals && newArrivals.length > 0 && (
        <section className="max-w-7xl mx-auto px-4 sm:px-6 py-20">
          <div className="flex items-end justify-between mb-10">
            <h2 className="text-xs tracking-[0.4em] uppercase text-muted-foreground">Шинэ ирэлт</h2>
            <Link href="/products?sort=newest" className="text-xs tracking-widest uppercase hover:text-muted-foreground transition-colors">
              Бүгдийг харах →
            </Link>
          </div>
          <ProductGrid products={newArrivals} />
        </section>
      )}

      {/* About strip */}
      <section className="border-t border-border py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-center">
            <div>
              <p className="text-[10px] tracking-widest uppercase text-muted-foreground mb-2">Онцлог</p>
              <p className="text-sm">Монголын нутагт эхлэлтэй, дэлхийд хүрэх хэмжээний загвар</p>
            </div>
            <div>
              <p className="text-[10px] tracking-widest uppercase text-muted-foreground mb-2">Чанар</p>
              <p className="text-sm">Монгол угсааны нарийн нэхмэл, хосгүй чанартай эдлэл</p>
            </div>
            <div>
              <p className="text-[10px] tracking-widest uppercase text-muted-foreground mb-2">Хүргэлт</p>
              <p className="text-sm">Улаанбаатар хотод 1-2 өдрийн дотор хүргэнэ</p>
            </div>
          </div>
        </div>
      </section>
    </>
  )
}
