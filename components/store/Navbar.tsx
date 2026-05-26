'use client'

import { useState, useEffect } from 'react'
import Link from 'next/link'
import { ShoppingBag, User, Menu, X } from 'lucide-react'
import { useCart } from '@/hooks/useCart'
import CartDrawer from './CartDrawer'

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)
  const [cartOpen, setCartOpen] = useState(false)
  const totalItems = useCart(s => s.totalItems)

  // Scroll байрлал хянах
  useEffect(() => {
    const handler = () => setScrolled(window.scrollY > 20)
    window.addEventListener('scroll', handler)
    return () => window.removeEventListener('scroll', handler)
  }, [])

  return (
    <>
      <nav
        className={`fixed top-0 left-0 right-0 z-40 transition-all duration-300 ${
          scrolled ? 'bg-background/95 backdrop-blur-sm border-b border-border' : 'bg-transparent'
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between">
          {/* Лого */}
          <Link
            href="/"
            className="text-xl font-bold tracking-[0.3em] uppercase text-foreground hover:opacity-70 transition-opacity"
          >
            EXILE
          </Link>

          {/* Desktop nav */}
          <div className="hidden md:flex items-center gap-10">
            <Link
              href="/products"
              className="text-xs tracking-widest uppercase text-muted-foreground hover:text-foreground transition-colors"
            >
              БҮТЭЭГДЭХҮҮН
            </Link>
            <Link
              href="/collections/new"
              className="text-xs tracking-widest uppercase text-muted-foreground hover:text-foreground transition-colors"
            >
              ЦУГЛУУЛГА
            </Link>
            <Link
              href="/collections/about"
              className="text-xs tracking-widest uppercase text-muted-foreground hover:text-foreground transition-colors"
            >
              ТУХАЙ
            </Link>
          </div>

          {/* Right icons */}
          <div className="flex items-center gap-4">
            <Link href="/account" className="text-muted-foreground hover:text-foreground transition-colors">
              <User className="h-5 w-5" />
            </Link>

            {/* Сагсны товч */}
            <button
              onClick={() => setCartOpen(true)}
              className="relative text-muted-foreground hover:text-foreground transition-colors cursor-pointer"
            >
              <ShoppingBag className="h-5 w-5" />
              {totalItems() > 0 && (
                <span className="absolute -top-2 -right-2 bg-foreground text-background text-[10px] font-bold rounded-full h-4 w-4 flex items-center justify-center">
                  {totalItems()}
                </span>
              )}
            </button>

            {/* Mobile menu button */}
            <button
              className="md:hidden text-muted-foreground hover:text-foreground transition-colors cursor-pointer"
              onClick={() => setMenuOpen(!menuOpen)}
            >
              {menuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>
        </div>

        {/* Mobile menu */}
        {menuOpen && (
          <div className="md:hidden bg-muted border-t border-border">
            <div className="flex flex-col px-6 py-6 gap-6">
              <Link
                href="/products"
                className="text-sm tracking-widest uppercase text-foreground"
                onClick={() => setMenuOpen(false)}
              >
                БҮТЭЭГДЭХҮҮН
              </Link>
              <Link
                href="/collections/new"
                className="text-sm tracking-widest uppercase text-foreground"
                onClick={() => setMenuOpen(false)}
              >
                ЦУГЛУУЛГА
              </Link>
              <Link
                href="/collections/about"
                className="text-sm tracking-widest uppercase text-foreground"
                onClick={() => setMenuOpen(false)}
              >
                ТУХАЙ
              </Link>
            </div>
          </div>
        )}
      </nav>

      <CartDrawer open={cartOpen} onClose={() => setCartOpen(false)} />
    </>
  )
}
