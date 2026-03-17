"use client"

import { useState } from "react"
import Image from "next/image"
import Link from "next/link"
import { useRouter } from "next/navigation"
import { motion } from "framer-motion"
import { ChevronLeft, Minus, Plus, ShoppingBag, Zap, Star, Truck, RotateCcw } from "lucide-react"
import { toast } from "sonner"
import type { Product } from "@/lib/types"
import { formatPrice, reviews } from "@/lib/products"
import { useCartStore } from "@/lib/store"
import { ProductCard } from "@/components/product-card"
import { Badge } from "@/components/ui/badge"

export function ProductDetailClient({
  product,
  relatedProducts,
}: {
  product: Product
  relatedProducts: Product[]
}) {
  const [selectedImage, setSelectedImage] = useState(0)
  const [selectedSize, setSelectedSize] = useState("")
  const [selectedColor, setSelectedColor] = useState("")
  const [quantity, setQuantity] = useState(1)
  const addItem = useCartStore((s) => s.addItem)
  const router = useRouter()

  const variantKey = `${selectedSize}-${selectedColor}`
  const stock = product.stockByVariant[variantKey] ?? 0
  const canAdd = selectedSize && selectedColor && stock > 0 && quantity <= stock

  const hasDiscount = product.compareAtPrice && product.compareAtPrice > product.price

  const handleAddToCart = () => {
    if (!selectedSize) {
      toast.error("Please select a size")
      return
    }
    if (!selectedColor) {
      toast.error("Please select a colour")
      return
    }
    if (quantity > stock) {
      toast.error("Not enough stock available")
      return
    }

    addItem({
      productId: product.id,
      slug: product.slug,
      name: product.name,
      price: product.price,
      image: product.images[0],
      size: selectedSize,
      color: selectedColor,
      quantity,
    })
    toast.success(`${product.name} added to cart`)
  }

  const handleBuyNow = () => {
    handleAddToCart()
    if (canAdd) {
      router.push("/checkout")
    }
  }

  return (
    <div className="mx-auto max-w-7xl px-4 py-6 lg:px-6 lg:py-10">
      {/* Breadcrumb */}
      <nav className="flex items-center gap-2 text-sm text-muted-foreground mb-6">
        <Link href="/shop" className="inline-flex items-center gap-1 hover:text-foreground transition-colors">
          <ChevronLeft className="size-3.5" />
          Shop
        </Link>
        <span>/</span>
        <Link href={`/shop?category=${product.category}`} className="hover:text-foreground transition-colors">
          {product.category}
        </Link>
        <span>/</span>
        <span className="text-foreground font-medium truncate">{product.name}</span>
      </nav>

      <div className="grid gap-8 lg:grid-cols-2 lg:gap-12">
        {/* Image Gallery */}
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.5 }}
        >
          <div className="relative aspect-[3/4] overflow-hidden rounded-lg bg-secondary">
            <Image
              src={product.images[selectedImage]}
              alt={product.name}
              fill
              className="object-cover"
              priority
              sizes="(max-width: 1024px) 100vw, 50vw"
            />
            <div className="absolute top-4 left-4 flex flex-col gap-1.5">
              {product.tags.includes("new") && (
                <Badge className="bg-foreground text-background text-[10px] uppercase tracking-wider font-semibold">New</Badge>
              )}
              {product.tags.includes("sale") && (
                <Badge className="bg-accent text-accent-foreground text-[10px] uppercase tracking-wider font-semibold">Sale</Badge>
              )}
              {product.tags.includes("limited") && (
                <Badge variant="outline" className="bg-background/80 backdrop-blur-sm text-foreground text-[10px] uppercase tracking-wider font-semibold">Limited</Badge>
              )}
            </div>
          </div>
          <div className="mt-3 flex gap-2">
            {product.images.map((img, i) => (
              <button
                key={i}
                onClick={() => setSelectedImage(i)}
                className={`relative size-16 overflow-hidden rounded-md transition-all ${
                  selectedImage === i ? "ring-2 ring-foreground" : "ring-1 ring-border opacity-70 hover:opacity-100"
                }`}
              >
                <Image src={img} alt={`${product.name} view ${i + 1}`} fill className="object-cover" sizes="64px" />
              </button>
            ))}
          </div>
        </motion.div>

        {/* Product Info */}
        <motion.div
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.5 }}
          className="flex flex-col"
        >
          <p className="text-xs uppercase tracking-[0.3em] text-muted-foreground font-medium">{product.category}</p>
          <h1 className="mt-2 text-2xl font-bold tracking-tight text-foreground lg:text-3xl">{product.name}</h1>

          <div className="mt-3 flex items-center gap-3">
            <p className="text-2xl font-bold text-foreground">{formatPrice(product.price)}</p>
            {hasDiscount && (
              <p className="text-lg text-muted-foreground line-through">{formatPrice(product.compareAtPrice!)}</p>
            )}
            {hasDiscount && (
              <Badge className="bg-accent text-accent-foreground text-xs">
                {Math.round((1 - product.price / product.compareAtPrice!) * 100)}% OFF
              </Badge>
            )}
          </div>

          {/* Reviews */}
          <div className="mt-4 flex items-center gap-2">
            <div className="flex">
              {[1, 2, 3, 4, 5].map((star) => (
                <Star key={star} className="size-4 fill-accent text-accent" />
              ))}
            </div>
            <span className="text-sm text-muted-foreground">({reviews.length} reviews)</span>
          </div>

          <p className="mt-5 text-sm leading-relaxed text-muted-foreground">{product.description}</p>

          {/* Size */}
          <div className="mt-6">
            <div className="flex items-center justify-between">
              <label className="text-xs font-semibold uppercase tracking-wider text-foreground">Size</label>
              {selectedSize && selectedColor && (
                <span className="text-xs text-muted-foreground">
                  {stock > 0 ? `${stock} in stock` : "Out of stock"}
                </span>
              )}
            </div>
            <div className="mt-2 flex flex-wrap gap-2">
              {product.sizes.map((size) => (
                <button
                  key={size}
                  onClick={() => setSelectedSize(size)}
                  className={`min-w-[48px] rounded-md border px-3 py-2 text-sm font-medium transition-colors ${
                    selectedSize === size
                      ? "border-foreground bg-foreground text-background"
                      : "border-input bg-card text-foreground hover:border-foreground"
                  }`}
                >
                  {size}
                </button>
              ))}
            </div>
          </div>

          {/* Color */}
          <div className="mt-5">
            <label className="text-xs font-semibold uppercase tracking-wider text-foreground">
              Colour {selectedColor && <span className="font-normal text-muted-foreground">- {selectedColor}</span>}
            </label>
            <div className="mt-2 flex flex-wrap gap-2">
              {product.colors.map((color) => (
                <button
                  key={color}
                  onClick={() => setSelectedColor(color)}
                  className={`rounded-md border px-4 py-2 text-sm font-medium transition-colors ${
                    selectedColor === color
                      ? "border-foreground bg-foreground text-background"
                      : "border-input bg-card text-foreground hover:border-foreground"
                  }`}
                >
                  {color}
                </button>
              ))}
            </div>
          </div>

          {/* Quantity */}
          <div className="mt-5">
            <label className="text-xs font-semibold uppercase tracking-wider text-foreground">Quantity</label>
            <div className="mt-2 flex items-center gap-0">
              <button
                onClick={() => setQuantity(Math.max(1, quantity - 1))}
                className="flex size-10 items-center justify-center rounded-l-md border border-input bg-card text-foreground hover:bg-secondary transition-colors"
                aria-label="Decrease quantity"
              >
                <Minus className="size-4" />
              </button>
              <div className="flex h-10 w-14 items-center justify-center border-y border-input bg-card text-sm font-medium text-foreground">
                {quantity}
              </div>
              <button
                onClick={() => setQuantity(Math.min(stock || 99, quantity + 1))}
                className="flex size-10 items-center justify-center rounded-r-md border border-input bg-card text-foreground hover:bg-secondary transition-colors"
                aria-label="Increase quantity"
              >
                <Plus className="size-4" />
              </button>
            </div>
          </div>

          {/* Buttons */}
          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <button
              onClick={handleAddToCart}
              disabled={!canAdd}
              className="flex-1 inline-flex items-center justify-center gap-2 rounded-md bg-foreground px-6 py-3.5 text-sm font-semibold text-background transition-colors hover:bg-foreground/90 disabled:opacity-50 disabled:cursor-not-allowed"
            >
              <ShoppingBag className="size-4" />
              Add to Cart
            </button>
            <button
              onClick={handleBuyNow}
              disabled={!canAdd}
              className="flex-1 inline-flex items-center justify-center gap-2 rounded-md border-2 border-foreground px-6 py-3.5 text-sm font-semibold text-foreground transition-colors hover:bg-foreground hover:text-background disabled:opacity-50 disabled:cursor-not-allowed"
            >
              <Zap className="size-4" />
              Buy Now
            </button>
          </div>

          {/* Perks */}
          <div className="mt-8 grid grid-cols-2 gap-4 rounded-lg border border-border p-4">
            <div className="flex items-center gap-3">
              <Truck className="size-5 text-muted-foreground shrink-0" />
              <div>
                <p className="text-xs font-medium text-foreground">Free shipping</p>
                <p className="text-[11px] text-muted-foreground">Over R500</p>
              </div>
            </div>
            <div className="flex items-center gap-3">
              <RotateCcw className="size-5 text-muted-foreground shrink-0" />
              <div>
                <p className="text-xs font-medium text-foreground">Easy returns</p>
                <p className="text-[11px] text-muted-foreground">30 days</p>
              </div>
            </div>
          </div>

          {/* Details */}
          {(product.material || product.care) && (
            <div className="mt-8 border-t border-border pt-6">
              <h3 className="text-xs font-semibold uppercase tracking-wider text-foreground">Details</h3>
              <div className="mt-3 flex flex-col gap-2 text-sm text-muted-foreground">
                {product.material && (
                  <p><span className="font-medium text-foreground">Material:</span> {product.material}</p>
                )}
                {product.care && (
                  <p><span className="font-medium text-foreground">Care:</span> {product.care}</p>
                )}
              </div>
            </div>
          )}

          {/* Reviews */}
          <div className="mt-8 border-t border-border pt-6">
            <h3 className="text-xs font-semibold uppercase tracking-wider text-foreground">Reviews</h3>
            <div className="mt-4 flex flex-col gap-4">
              {reviews.slice(0, 3).map((review) => (
                <div key={review.id} className="rounded-lg border border-border p-4">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <div className="flex">
                        {[1, 2, 3, 4, 5].map((star) => (
                          <Star
                            key={star}
                            className={`size-3 ${star <= review.rating ? "fill-accent text-accent" : "text-border"}`}
                          />
                        ))}
                      </div>
                      <span className="text-sm font-medium text-foreground">{review.author}</span>
                    </div>
                    <span className="text-xs text-muted-foreground">{review.date}</span>
                  </div>
                  <p className="mt-2 text-sm text-muted-foreground">{review.comment}</p>
                </div>
              ))}
            </div>
          </div>
        </motion.div>
      </div>

      {/* Related Products */}
      {relatedProducts.length > 0 && (
        <section className="mt-16 border-t border-border pt-12">
          <h2 className="text-xl font-bold tracking-tight text-foreground">You Might Also Like</h2>
          <div className="mt-6 grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4 lg:gap-6">
            {relatedProducts.map((p, i) => (
              <ProductCard key={p.id} product={p} index={i} />
            ))}
          </div>
        </section>
      )}
    </div>
  )
}
