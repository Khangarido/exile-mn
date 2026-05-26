import Link from 'next/link'
import { XCircle } from 'lucide-react'
import { Button } from '@/components/ui/button'

export default function PaymentFailedPage() {
  return (
    <div className="max-w-md mx-auto px-4 py-32 text-center">
      <XCircle className="h-12 w-12 mx-auto mb-6 text-destructive" />
      <h1 className="text-lg font-medium mb-3">Төлбөр амжилтгүй боллоо</h1>
      <p className="text-sm text-muted-foreground mb-8">
        Төлбөр хийхэд алдаа гарлаа. Дахин оролдоно уу эсвэл холбоо барина уу.
      </p>
      <div className="flex flex-col gap-3">
        <Button asChild className="tracking-widest uppercase">
          <Link href="/checkout">ДАХИН ОРОЛДОХ</Link>
        </Button>
        <Button asChild variant="outline" className="tracking-widest uppercase">
          <Link href="/">НҮҮР ХУУДАС</Link>
        </Button>
      </div>
    </div>
  )
}
