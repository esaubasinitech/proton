"use client"

import { useState, useMemo, Suspense } from "react"
import { useSearchParams } from "next/navigation"
import { SlidersHorizontal, X, ChevronDown } from "lucide-react"
import { motion, AnimatePresence } from "framer-motion"
import { products, categories, formatPrice } from "@/lib/products"
import { ProductCard } from "@/components/product-card"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
} from "@/components/ui/sheet"
const allSizes = ["S", "M", "L", "XL", "One Size", "S/M", "L/XL"]
const allColors = Array.from(new Set(products.flatMap((p) => p.colors))).sort()
const priceRanges = [
  { label: "Under R300", min: 0, max: 300 },
  { label: "R300 - R500", min: 300, max: 500 },
  { label: "R500 - R1000", min: 500, max: 1000 },
  { label: "Over R1000", min: 1000, max: Infinity },
]

type SortOption = "newest" | "price-asc" | "price-desc"

function ShopContent() {
  const searchParams = useSearchParams()
  const initialCategory = searchParams.get("category") || ""
  const initialSearch = searchParams.get("search") || ""

  const [selectedCategory, setSelectedCategory] = useState(initialCategory)
  const [selectedSizes, setSelectedSizes] = useState<string[]>([])
  const [selectedColors, setSelectedColors] = useState<string[]>([])
  const [selectedPriceRange, setSelectedPriceRange] = useState<number | null>(null)
  const [inStockOnly, setInStockOnly] = useState(false)
  const [sortBy, setSortBy] = useState<SortOption>("newest")
  const [searchQuery, setSearchQuery] = useState(initialSearch)
  const [mobileFiltersOpen, setMobileFiltersOpen] = useState(false)
  const [page, setPage] = useState(1)

  const ITEMS_PER_PAGE = 12

  const filteredProducts = useMemo(() => {
    let filtered = [...products]

    if (searchQuery) {
      const q = searchQuery.toLowerCase()
      filtered = filtered.filter(
        (p) =>
          p.name.toLowerCase().includes(q) ||
          p.category.toLowerCase().includes(q) ||
          p.tags.some((t) => t.includes(q))
      )
    }

    if (selectedCategory) {
      filtered = filtered.filter((p) => p.category === selectedCategory)
    }

    if (selectedSizes.length > 0) {
      filtered = filtered.filter((p) => p.sizes.some((s) => selectedSizes.includes(s)))
    }

    if (selectedColors.length > 0) {
      filtered = filtered.filter((p) => p.colors.some((c) => selectedColors.includes(c)))
    }

    if (selectedPriceRange !== null) {
      const range = priceRanges[selectedPriceRange]
      filtered = filtered.filter((p) => p.price >= range.min && p.price < range.max)
    }

    if (inStockOnly) {
      filtered = filtered.filter((p) =>
        Object.values(p.stockByVariant).some((stock) => stock > 0)
      )
    }

    switch (sortBy) {
      case "price-asc":
        filtered.sort((a, b) => a.price - b.price)
        break
      case "price-desc":
        filtered.sort((a, b) => b.price - a.price)
        break
      case "newest":
      default:
        filtered.sort((a, b) => {
          const aNew = a.tags.includes("new") ? 1 : 0
          const bNew = b.tags.includes("new") ? 1 : 0
          return bNew - aNew
        })
    }

    return filtered
  }, [selectedCategory, selectedSizes, selectedColors, selectedPriceRange, inStockOnly, sortBy, searchQuery])

  const paginatedProducts = filteredProducts.slice(0, page * ITEMS_PER_PAGE)
  const hasMore = paginatedProducts.length < filteredProducts.length

  const activeFilterCount = [
    selectedCategory ? 1 : 0,
    selectedSizes.length > 0 ? 1 : 0,
    selectedColors.length > 0 ? 1 : 0,
    selectedPriceRange !== null ? 1 : 0,
    inStockOnly ? 1 : 0,
  ].reduce((a, b) => a + b, 0)

  const clearAllFilters = () => {
    setSelectedCategory("")
    setSelectedSizes([])
    setSelectedColors([])
    setSelectedPriceRange(null)
    setInStockOnly(false)
    setSearchQuery("")
    setPage(1)
  }

  const toggleSize = (size: string) => {
    setSelectedSizes((prev) => (prev.includes(size) ? prev.filter((s) => s !== size) : [...prev, size]))
    setPage(1)
  }

  const toggleColor = (color: string) => {
    setSelectedColors((prev) => (prev.includes(color) ? prev.filter((c) => c !== color) : [...prev, color]))
    setPage(1)
  }

  const FilterPanel = ({ onClose }: { onClose?: () => void }) => (
    <div className="flex flex-col gap-6">
      {/* Search */}
      <div>
        <label className="text-xs font-semibold uppercase tracking-wider text-foreground">Search</label>
        <input
          type="text"
          placeholder="Search products..."
          value={searchQuery}
          onChange={(e) => { setSearchQuery(e.target.value); setPage(1) }}
          className="mt-2 w-full rounded-md border border-input bg-secondary px-3 py-2 text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-ring"
        />
      </div>

      {/* Category */}
      <div>
        <label className="text-xs font-semibold uppercase tracking-wider text-foreground">Category</label>
        <div className="mt-2 flex flex-wrap gap-2">
          <button
            onClick={() => { setSelectedCategory(""); setPage(1) }}
            className={`rounded-md px-3 py-1.5 text-xs font-medium transition-colors ${
              !selectedCategory ? "bg-foreground text-background" : "bg-secondary text-foreground hover:bg-secondary/80"
            }`}
          >
            All
          </button>
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => { setSelectedCategory(cat === selectedCategory ? "" : cat); setPage(1) }}
              className={`rounded-md px-3 py-1.5 text-xs font-medium transition-colors ${
                selectedCategory === cat ? "bg-foreground text-background" : "bg-secondary text-foreground hover:bg-secondary/80"
              }`}
            >
              {cat}
            </button>
          ))}
        </div>
      </div>

      {/* Price */}
      <div>
        <label className="text-xs font-semibold uppercase tracking-wider text-foreground">Price</label>
        <div className="mt-2 flex flex-col gap-1.5">
          {priceRanges.map((range, i) => (
            <button
              key={range.label}
              onClick={() => { setSelectedPriceRange(selectedPriceRange === i ? null : i); setPage(1) }}
              className={`rounded-md px-3 py-2 text-left text-xs font-medium transition-colors ${
                selectedPriceRange === i ? "bg-foreground text-background" : "bg-secondary text-foreground hover:bg-secondary/80"
              }`}
            >
              {range.label}
            </button>
          ))}
        </div>
      </div>

      {/* Sizes */}
      <div>
        <label className="text-xs font-semibold uppercase tracking-wider text-foreground">Size</label>
        <div className="mt-2 flex flex-wrap gap-2">
          {allSizes.map((size) => (
            <button
              key={size}
              onClick={() => toggleSize(size)}
              className={`rounded-md px-3 py-1.5 text-xs font-medium transition-colors ${
                selectedSizes.includes(size) ? "bg-foreground text-background" : "bg-secondary text-foreground hover:bg-secondary/80"
              }`}
            >
              {size}
            </button>
          ))}
        </div>
      </div>

      {/* Colors */}
      <div>
        <label className="text-xs font-semibold uppercase tracking-wider text-foreground">Color</label>
        <div className="mt-2 flex flex-wrap gap-2">
          {allColors.map((color) => (
            <button
              key={color}
              onClick={() => toggleColor(color)}
              className={`rounded-md px-3 py-1.5 text-xs font-medium transition-colors ${
                selectedColors.includes(color) ? "bg-foreground text-background" : "bg-secondary text-foreground hover:bg-secondary/80"
              }`}
            >
              {color}
            </button>
          ))}
        </div>
      </div>

      {/* In Stock */}
      <div className="flex items-center gap-3">
        <button
          onClick={() => { setInStockOnly(!inStockOnly); setPage(1) }}
          className={`size-5 rounded border transition-colors flex items-center justify-center ${
            inStockOnly ? "bg-foreground border-foreground" : "border-input"
          }`}
          role="checkbox"
          aria-checked={inStockOnly}
        >
          {inStockOnly && (
            <svg className="size-3 text-background" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={3}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
            </svg>
          )}
        </button>
        <label className="text-xs font-medium text-foreground">In stock only</label>
      </div>

      {activeFilterCount > 0 && (
        <button
          onClick={() => { clearAllFilters(); onClose?.() }}
          className="text-xs font-medium text-muted-foreground underline underline-offset-4 hover:text-foreground"
        >
          Clear all filters
        </button>
      )}
    </div>
  )

  return (
    <div className="mx-auto max-w-7xl px-4 py-8 lg:px-6 lg:py-12">
      {/* Header */}
      <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <h1 className="text-3xl font-bold tracking-tight text-foreground">
            {selectedCategory || "All Products"}
          </h1>
          <p className="mt-1 text-sm text-muted-foreground">
            {filteredProducts.length} {filteredProducts.length === 1 ? "product" : "products"}
          </p>
        </div>
        <div className="flex items-center gap-3">
          <button
            onClick={() => setMobileFiltersOpen(true)}
            className="inline-flex items-center gap-2 rounded-md border border-input px-3 py-2 text-sm font-medium text-foreground lg:hidden"
          >
            <SlidersHorizontal className="size-4" />
            Filters
            {activeFilterCount > 0 && (
              <span className="flex size-5 items-center justify-center rounded-full bg-foreground text-[10px] text-background font-semibold">
                {activeFilterCount}
              </span>
            )}
          </button>
          <Select value={sortBy} onValueChange={(v) => setSortBy(v as SortOption)}>
            <SelectTrigger className="w-[160px]">
              <SelectValue placeholder="Sort by" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="newest">Newest</SelectItem>
              <SelectItem value="price-asc">Price: Low to High</SelectItem>
              <SelectItem value="price-desc">Price: High to Low</SelectItem>
            </SelectContent>
          </Select>
        </div>
      </div>

      {/* Active filters */}
      {activeFilterCount > 0 && (
        <div className="mt-4 flex flex-wrap items-center gap-2">
          {selectedCategory && (
            <span className="inline-flex items-center gap-1 rounded-full bg-secondary px-3 py-1 text-xs font-medium text-foreground">
              {selectedCategory}
              <button onClick={() => setSelectedCategory("")} aria-label={`Remove ${selectedCategory} filter`}><X className="size-3" /></button>
            </span>
          )}
          {selectedSizes.map((s) => (
            <span key={s} className="inline-flex items-center gap-1 rounded-full bg-secondary px-3 py-1 text-xs font-medium text-foreground">
              {s}
              <button onClick={() => toggleSize(s)} aria-label={`Remove ${s} filter`}><X className="size-3" /></button>
            </span>
          ))}
          {selectedColors.map((c) => (
            <span key={c} className="inline-flex items-center gap-1 rounded-full bg-secondary px-3 py-1 text-xs font-medium text-foreground">
              {c}
              <button onClick={() => toggleColor(c)} aria-label={`Remove ${c} filter`}><X className="size-3" /></button>
            </span>
          ))}
          {selectedPriceRange !== null && (
            <span className="inline-flex items-center gap-1 rounded-full bg-secondary px-3 py-1 text-xs font-medium text-foreground">
              {priceRanges[selectedPriceRange].label}
              <button onClick={() => setSelectedPriceRange(null)} aria-label="Remove price filter"><X className="size-3" /></button>
            </span>
          )}
          <button onClick={clearAllFilters} className="text-xs font-medium text-muted-foreground underline underline-offset-4 hover:text-foreground">
            Clear all
          </button>
        </div>
      )}

      {/* Main layout */}
      <div className="mt-8 flex gap-8">
        {/* Desktop filters */}
        <aside className="hidden w-56 shrink-0 lg:block">
          <FilterPanel />
        </aside>

        {/* Products grid */}
        <div className="flex-1">
          {filteredProducts.length === 0 ? (
            <div className="flex flex-col items-center justify-center py-20 text-center">
              <div className="size-16 rounded-full bg-secondary flex items-center justify-center">
                <SlidersHorizontal className="size-6 text-muted-foreground" />
              </div>
              <h3 className="mt-4 text-lg font-semibold text-foreground">No products found</h3>
              <p className="mt-2 text-sm text-muted-foreground">Try adjusting your filters or search query.</p>
              <button
                onClick={clearAllFilters}
                className="mt-4 rounded-md bg-foreground px-4 py-2 text-sm font-medium text-background"
              >
                Clear Filters
              </button>
            </div>
          ) : (
            <>
              <div className="grid grid-cols-2 gap-4 sm:grid-cols-2 lg:grid-cols-3 lg:gap-6">
                <AnimatePresence>
                  {paginatedProducts.map((product, i) => (
                    <ProductCard key={product.id} product={product} index={i} />
                  ))}
                </AnimatePresence>
              </div>
              {hasMore && (
                <div className="mt-10 flex justify-center">
                  <button
                    onClick={() => setPage((p) => p + 1)}
                    className="inline-flex items-center gap-2 rounded-md border border-input px-6 py-3 text-sm font-medium text-foreground transition-colors hover:bg-secondary"
                  >
                    Load More
                    <ChevronDown className="size-4" />
                  </button>
                </div>
              )}
            </>
          )}
        </div>
      </div>

      {/* Mobile filters sheet */}
      <Sheet open={mobileFiltersOpen} onOpenChange={setMobileFiltersOpen}>
        <SheetContent side="bottom" className="h-[85vh] overflow-y-auto rounded-t-xl">
          <SheetHeader>
            <SheetTitle>Filters</SheetTitle>
          </SheetHeader>
          <div className="p-4">
            <FilterPanel onClose={() => setMobileFiltersOpen(false)} />
          </div>
          <div className="sticky bottom-0 border-t border-border bg-background p-4">
            <button
              onClick={() => setMobileFiltersOpen(false)}
              className="w-full rounded-md bg-foreground py-3 text-sm font-semibold text-background"
            >
              Show {filteredProducts.length} {filteredProducts.length === 1 ? "product" : "products"}
            </button>
          </div>
        </SheetContent>
      </Sheet>
    </div>
  )
}

export default function ShopPage() {
  return (
    <Suspense fallback={
      <div className="mx-auto max-w-7xl px-4 py-12 lg:px-6">
        <div className="h-8 w-48 rounded bg-secondary animate-pulse" />
        <div className="mt-8 grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4 lg:gap-6">
          {Array.from({ length: 8 }).map((_, i) => (
            <div key={i} className="space-y-3">
              <div className="aspect-[3/4] rounded-lg bg-secondary animate-pulse" />
              <div className="h-3 w-20 rounded bg-secondary animate-pulse" />
              <div className="h-4 w-32 rounded bg-secondary animate-pulse" />
              <div className="h-4 w-16 rounded bg-secondary animate-pulse" />
            </div>
          ))}
        </div>
      </div>
    }>
      <ShopContent />
    </Suspense>
  )
}
