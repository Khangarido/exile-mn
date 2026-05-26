import Link from 'next/link'
import { Separator } from '@/components/ui/separator'

export default function Footer() {
  return (
    <footer className="border-t border-border mt-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-12">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 mb-12">
          {/* Лого болон тухай */}
          <div className="col-span-2 md:col-span-1">
            <Link href="/" className="text-lg font-bold tracking-[0.3em] uppercase">
              EXILE
            </Link>
            <p className="mt-3 text-xs text-muted-foreground leading-relaxed">
              Чоно шиг зоримог.<br />
              Чи шиг өвөрмөц.
            </p>
          </div>

          {/* Навигаци */}
          <div>
            <p className="text-[10px] tracking-widest uppercase text-muted-foreground mb-4">Дэлгүүр</p>
            <ul className="space-y-3">
              <li>
                <Link href="/products" className="text-xs text-foreground hover:text-muted-foreground transition-colors">
                  Бүтээгдэхүүн
                </Link>
              </li>
              <li>
                <Link href="/collections/new" className="text-xs text-foreground hover:text-muted-foreground transition-colors">
                  Шинэ цуглуулга
                </Link>
              </li>
              <li>
                <Link href="/collections/sale" className="text-xs text-foreground hover:text-muted-foreground transition-colors">
                  Sale
                </Link>
              </li>
            </ul>
          </div>

          {/* Тусламж */}
          <div>
            <p className="text-[10px] tracking-widest uppercase text-muted-foreground mb-4">Тусламж</p>
            <ul className="space-y-3">
              <li>
                <Link href="/account" className="text-xs text-foreground hover:text-muted-foreground transition-colors">
                  Захиалга шалгах
                </Link>
              </li>
              <li>
                <Link href="/collections/about" className="text-xs text-foreground hover:text-muted-foreground transition-colors">
                  Хүргэлт
                </Link>
              </li>
              <li>
                <Link href="/collections/about" className="text-xs text-foreground hover:text-muted-foreground transition-colors">
                  Буцаалт
                </Link>
              </li>
            </ul>
          </div>

          {/* Холбоо барих */}
          <div>
            <p className="text-[10px] tracking-widest uppercase text-muted-foreground mb-4">Холбоо барих</p>
            <ul className="space-y-3">
              <li className="text-xs text-foreground">info@exile.mn</li>
              <li className="text-xs text-foreground">+976 9000 0000</li>
              <li className="text-xs text-muted-foreground">Улаанбаатар, Монгол</li>
            </ul>
          </div>
        </div>

        <Separator />

        <div className="flex flex-col sm:flex-row justify-between items-center gap-4 pt-6">
          <p className="text-[10px] text-muted-foreground tracking-widest uppercase">
            © {new Date().getFullYear()} EXILE. Бүх эрх хуулиар хамгаалагдсан.
          </p>
          <p className="text-[10px] text-muted-foreground tracking-widest uppercase">
            УЛААНБААТАР. 2024.
          </p>
        </div>
      </div>
    </footer>
  )
}
