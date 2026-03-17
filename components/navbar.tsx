"use client"

import Link from "next/link"
import { useState, useEffect } from "react"
import { Search, ShoppingBag, Menu, X, ChevronRight } from "lucide-react"
import { useCartStore, useUIStore } from "@/lib/store"
import { products } from "@/lib/products"
import { Badge } from "@/components/ui/badge"
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
} from "@/components/ui/sheet"
import { usePathname, useRouter } from "next/navigation"

const navLinks = [
  { href: "/shop", label: "Shop" },
  { href: "/shop?category=Streetwear", label: "Streetwear" },
  { href: "/shop?category=Hoodies", label: "Hoodies" },
  { href: "/shop?category=Tees", label: "Tees" },
  { href: "/shop?category=Caps", label: "Caps" },
  { href: "/shop?category=Accessories", label: "Accessories" },
]

export function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [searchQuery, setSearchQuery] = useState("")
  const [searchResults, setSearchResults] = useState<typeof products>([])
  const { mobileMenuOpen, searchOpen, setMobileMenuOpen, setSearchOpen } = useUIStore()
  const itemCount = useCartStore((s) => s.getItemCount())
  const pathname = usePathname()
  const router = useRouter()

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20)
    window.addEventListener("scroll", handleScroll)
    return () => window.removeEventListener("scroll", handleScroll)
  }, [])

  useEffect(() => {
    setMobileMenuOpen(false)
    setSearchOpen(false)
  }, [pathname, setMobileMenuOpen, setSearchOpen])

  useEffect(() => {
    if (searchQuery.length >= 2) {
      const q = searchQuery.toLowerCase()
      setSearchResults(
        products.filter(
          (p) =>
            p.name.toLowerCase().includes(q) ||
            p.category.toLowerCase().includes(q) ||
            p.tags.some((t) => t.includes(q))
        ).slice(0, 5)
      )
    } else {
      setSearchResults([])
    }
  }, [searchQuery])

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    if (searchQuery.trim()) {
      router.push(`/shop?search=${encodeURIComponent(searchQuery.trim())}`)
      setSearchOpen(false)
      setSearchQuery("")
    }
  }

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
          scrolled
            ? "bg-background/95 backdrop-blur-md border-b border-border shadow-sm"
            : "bg-background/80 backdrop-blur-sm"
        }`}
      >
        <nav className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3 lg:px-6">
          <div className="flex items-center lg:hidden">
            <button
              onClick={() => setMobileMenuOpen(true)}
              className="p-2 -ml-2 text-foreground"
              aria-label="Open menu"
            >
              <Menu className="size-5" />
            </button>
          </div>

          <Link href="/" className="text-xl font-bold tracking-[0.2em] uppercase text-foreground">
            Pronto
          </Link>

          <div className="hidden lg:flex items-center gap-8">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="text-sm font-medium text-muted-foreground hover:text-foreground transition-colors uppercase tracking-wider"
              >
                {link.label}
              </Link>
            ))}
          </div>

          <div className="flex items-center gap-2">
            <button
              onClick={() => setSearchOpen(!searchOpen)}
              className="p-2 text-foreground hover:text-muted-foreground transition-colors"
              aria-label="Search"
            >
              <Search className="size-5" />
            </button>

            <Link
              href="/cart"
              className="relative p-2 text-foreground hover:text-muted-foreground transition-colors"
              aria-label={`Cart with ${itemCount} items`}
            >
              <ShoppingBag className="size-5" />
              {itemCount > 0 && (
                <Badge className="absolute -top-0.5 -right-0.5 size-5 flex items-center justify-center rounded-full p-0 text-[10px]">
                  {itemCount}
                </Badge>
              )}
            </Link>
          </div>
        </nav>

        {searchOpen && (
          <div className="border-t border-border bg-background px-4 py-3 lg:px-6">
            <form onSubmit={handleSearchSubmit} className="mx-auto max-w-2xl">
              <div className="flex items-center gap-3 rounded-lg border border-input bg-secondary px-4 py-2.5">
                <Search className="size-4 text-muted-foreground shrink-0" />
                <input
                  type="text"
                  placeholder="Search products..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="flex-1 bg-transparent text-sm text-foreground placeholder:text-muted-foreground focus:outline-none"
                  autoFocus
                />
                <button
                  type="button"
                  onClick={() => {
                    setSearchOpen(false)
                    setSearchQuery("")
                  }}
                  className="text-muted-foreground hover:text-foreground"
                >
                  <X className="size-4" />
                </button>
              </div>
              {searchResults.length > 0 && (
                <div className="mt-2 rounded-lg border border-border bg-card divide-y divide-border">
                  {searchResults.map((product) => (
                    <Link
                      key={product.id}
                      href={`/product/${product.slug}`}
                      className="flex items-center gap-3 px-4 py-3 hover:bg-secondary transition-colors"
                      onClick={() => {
                        setSearchOpen(false)
                        setSearchQuery("")
                      }}
                    >
                      <img
                        src={product.images[0]}
                        alt={product.name}
                        className="size-10 rounded-md object-cover"
                      />
                      <div className="flex-1 min-w-0">
                        <p className="text-sm font-medium text-foreground truncate">{product.name}</p>
                        <p className="text-xs text-muted-foreground">{product.category}</p>
                      </div>
                      <p className="text-sm font-medium text-foreground">R {product.price}</p>
                    </Link>
                  ))}
                </div>
              )}
            </form>
          </div>
        )}
      </header>

      <Sheet open={mobileMenuOpen} onOpenChange={setMobileMenuOpen}>
        <SheetContent side="left" className="w-full sm:max-w-sm p-0">
          <SheetHeader className="p-6 pb-4">
            <SheetTitle className="text-xl font-bold tracking-[0.2em] uppercase">Pronto</SheetTitle>
          </SheetHeader>
          <nav className="flex flex-col">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="flex items-center justify-between px-6 py-4 text-base font-medium text-foreground hover:bg-secondary transition-colors border-b border-border"
              >
                {link.label}
                <ChevronRight className="size-4 text-muted-foreground" />
              </Link>
            ))}
            <Link
              href="/account"
              className="flex items-center justify-between px-6 py-4 text-base font-medium text-foreground hover:bg-secondary transition-colors border-b border-border"
            >
              Account
              <ChevronRight className="size-4 text-muted-foreground" />
            </Link>
          </nav>
        </SheetContent>
      </Sheet>

      <div className="h-[57px]" />
    </>
  )
}
