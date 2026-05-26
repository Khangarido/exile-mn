'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { z } from 'zod'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Textarea } from '@/components/ui/textarea'
import { Switch } from '@/components/ui/switch'
import { createClient } from '@/lib/supabase/client'
import { Product, Category } from '@/types'

const schema = z.object({
  name: z.string().min(1, 'Нэр оруулна уу'),
  slug: z.string().min(1, 'Slug оруулна уу').regex(/^[a-z0-9-]+$/, 'Зөвхөн жижиг үсэг, тоо, зураас'),
  description: z.string().optional(),
  price: z.coerce.number().min(1, 'Үнэ оруулна уу'),
  compare_price: z.coerce.number().optional(),
  category_id: z.string().optional(),
  sizes: z.string().min(1, 'Хэмжээ оруулна уу'),
  is_published: z.boolean(),
  is_featured: z.boolean(),
})

type FormData = z.infer<typeof schema>

interface ProductFormProps {
  product?: Product
  categories: Category[]
}

export default function ProductForm({ product, categories }: ProductFormProps) {
  const router = useRouter()
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)

  const { register, handleSubmit, setValue, watch, formState: { errors } } = useForm<FormData>({
    resolver: zodResolver(schema),
    defaultValues: {
      name: product?.name ?? '',
      slug: product?.slug ?? '',
      description: product?.description ?? '',
      price: product?.price ?? 0,
      compare_price: product?.compare_price ?? undefined,
      category_id: product?.category_id ?? '',
      sizes: product?.sizes?.join(', ') ?? '',
      is_published: product?.is_published ?? true,
      is_featured: product?.is_featured ?? false,
    },
  })

  const isPublished = watch('is_published')
  const isFeatured = watch('is_featured')

  const onSubmit = async (data: FormData) => {
    setLoading(true)
    setError(null)

    const supabase = createClient()
    const sizes = data.sizes.split(',').map(s => s.trim()).filter(Boolean)
    const stock: Record<string, number> = {}
    sizes.forEach(s => { stock[s] = product?.stock?.[s] ?? 10 })

    const payload = {
      name: data.name,
      slug: data.slug,
      description: data.description ?? null,
      price: data.price,
      compare_price: data.compare_price ?? null,
      category_id: data.category_id || null,
      sizes,
      stock,
      is_published: data.is_published,
      is_active: data.is_published,
      is_featured: data.is_featured,
    }

    const { error } = product
      ? await supabase.from('products').update(payload).eq('id', product.id)
      : await supabase.from('products').insert(payload)

    if (error) {
      setError('Хадгалахад алдаа гарлаа.')
      setLoading(false)
      return
    }

    router.push('/admin/products')
    router.refresh()
  }

  const generateSlug = () => {
    const name = watch('name')
    setValue('slug', name.toLowerCase().replace(/\s+/g, '-').replace(/[^a-z0-9-]/g, ''))
  }

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-6 max-w-2xl">
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
        <div className="space-y-2">
          <Label htmlFor="name">Нэр</Label>
          <Input id="name" {...register('name')} onBlur={generateSlug} />
          {errors.name && <p className="text-xs text-destructive">{errors.name.message}</p>}
        </div>

        <div className="space-y-2">
          <Label htmlFor="slug">Slug</Label>
          <Input id="slug" {...register('slug')} />
          {errors.slug && <p className="text-xs text-destructive">{errors.slug.message}</p>}
        </div>

        <div className="space-y-2">
          <Label htmlFor="price">Үнэ (₮)</Label>
          <Input id="price" type="number" {...register('price')} />
          {errors.price && <p className="text-xs text-destructive">{errors.price.message}</p>}
        </div>

        <div className="space-y-2">
          <Label htmlFor="compare_price">Харьцуулах үнэ (₮)</Label>
          <Input id="compare_price" type="number" {...register('compare_price')} />
        </div>

        <div className="space-y-2">
          <Label htmlFor="category_id">Ангилал</Label>
          <select id="category_id" {...register('category_id')} className="w-full h-10 border border-input bg-background px-3 text-sm">
            <option value="">— сонгоно уу —</option>
            {categories.map(c => (
              <option key={c.id} value={c.id}>{c.name}</option>
            ))}
          </select>
        </div>

        <div className="space-y-2">
          <Label htmlFor="sizes">Хэмжээнүүд (таслалаар)</Label>
          <Input id="sizes" {...register('sizes')} placeholder="XS, S, M, L, XL" />
          {errors.sizes && <p className="text-xs text-destructive">{errors.sizes.message}</p>}
        </div>
      </div>

      <div className="space-y-2">
        <Label htmlFor="description">Тайлбар</Label>
        <Textarea id="description" {...register('description')} rows={4} />
      </div>

      <div className="flex gap-8">
        <div className="flex items-center gap-3">
          <Switch
            id="is_published"
            checked={isPublished}
            onCheckedChange={v => setValue('is_published', v)}
          />
          <Label htmlFor="is_published">Нийтлэх</Label>
        </div>
        <div className="flex items-center gap-3">
          <Switch
            id="is_featured"
            checked={isFeatured}
            onCheckedChange={v => setValue('is_featured', v)}
          />
          <Label htmlFor="is_featured">Онцлох</Label>
        </div>
      </div>

      {error && <p className="text-xs text-destructive">{error}</p>}

      <div className="flex gap-3">
        <Button type="submit" disabled={loading} className="tracking-widest uppercase">
          {loading ? 'ХАДГАЛЖ БАЙНА...' : 'ХАДГАЛАХ'}
        </Button>
        <Button type="button" variant="outline" onClick={() => router.back()} className="tracking-widest uppercase">
          БУЦАХ
        </Button>
      </div>
    </form>
  )
}
