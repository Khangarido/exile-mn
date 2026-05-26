import Link from 'next/link'
import { CheckCircle } from 'lucide-react'
import { Button } from '@/components/ui/button'

export default function PaymentSuccessPage() {
  return (
    <div className="max-w-md mx-auto px-4 py-32 text-center">
      <CheckCircle className="h-12 w-12 mx-auto mb-6 text-foreground" />
      <h1 className="text-lg font-medium mb-3">Төлбөр амжилттай!</h1>
      <p className="text-sm text-muted-foreground mb-8">
        Таны захиалга баталгаажлаа. Бид тантай удахгүй холбогдох болно.
      </p>
      <div className="flex flex-col gap-3">
        <Button asChild className="tracking-widest uppercase">
          <Link href="/account">ЗАХИАЛГА ХАРАХ</Link>
        </Button>
        <Button asChild variant="outline" className="tracking-widest uppercase">
          <Link href="/products">ДЭЛГҮҮР ҮРГЭЛЖЛҮҮЛЭХ</Link>
        </Button>
      </div>
    </div>
  )
}
