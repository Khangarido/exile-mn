import { Metadata } from 'next'
import CheckoutForm from '@/components/store/CheckoutForm'

export const metadata: Metadata = { title: 'Төлбөр хийх' }

export default function CheckoutPage() {
  return (
    <div className="max-w-2xl mx-auto px-4 sm:px-6 py-12">
      <h1 className="text-xs tracking-[0.4em] uppercase text-muted-foreground mb-10">
        Захиалга баталгаажуулах
      </h1>
      <CheckoutForm />
    </div>
  )
}
