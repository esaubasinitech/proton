"use client"

import { useState } from "react"
import Image from "next/image"
import Link from "next/link"
import { motion, AnimatePresence } from "framer-motion"
import { Minus, Plus, Trash2, ShoppingBag, ArrowRight, Tag, X, Truck, MapPin } from "lucide-react"
import { useCartStore } from "@/lib/store"
import { formatPrice } from "@/lib/products"
import { toast } from "sonner"

const SHIPPING_STANDARD = 99
const SHIPPING_FREE_THRESHOLD = 500

export default function CartPage() {
  const { items, removeItem, updateQuantity, promoCode, promoDiscount, applyPromo, removePromo, getSubtotal } = useCartStore()
  const [promoInput, setPromoInput] = useState("")
  const [deliveryMethod, setDeliveryMethod] = useState<"delivery" | "pickup">("delivery")

  const subtotal = getSubtotal()
  const shippingCost = deliveryMethod === "pickup" ? 0 : subtotal >= SHIPPING_FREE_THRESHOLD ? 0 : SHIPPING_STANDARD
  const discount = promoDiscount > 0 ? Math.round(subtotal * (promoDiscount / 100)) : 0
  const total = subtotal - discount + shippingCost

  const handleApplyPromo = () => {
    if (promoInput.trim()) {
      const success = applyPromo(promoInput.trim())
      if (success) {
        toast.success(`Promo code applied! ${promoDiscount || ""}% off`)
        setPromoInput("")
      } else {
        toast.error("Invalid promo code")
      }
    }
  }

  if (items.length === 0) {
    return (
      <div className="mx-auto flex max-w-7xl flex-col items-center justify-center px-4 py-24 text-center lg:px-6">
        <div className="flex size-20 items-center justify-center rounded-full bg-secondary">
          <ShoppingBag className="size-8 text-muted-foreground" />
        </div>
        <h1 className="mt-6 text-2xl font-bold text-foreground">Your cart is empty</h1>
        <p className="mt-2 text-sm text-muted-foreground">Looks like you have not added anything yet.</p>
        <Link
          href="/shop"
          className="mt-8 inline-flex items-center gap-2 rounded-md bg-foreground px-6 py-3 text-sm font-semibold text-background transition-colors hover:bg-foreground/90"
        >
          Continue Shopping
          <ArrowRight className="size-4" />
        </Link>
      </div>
    )
  }

  return (
    <div className="mx-auto max-w-7xl px-4 py-8 lg:px-6 lg:py-12">
      <h1 className="text-3xl font-bold tracking-tight text-foreground">Shopping Cart</h1>
      <p className="mt-1 text-sm text-muted-foreground">
        {items.length} {items.length === 1 ? "item" : "items"} in your cart
      </p>

      <div className="mt-8 grid gap-8 lg:grid-cols-[1fr_380px]">
        {/* Cart Items */}
        <div className="flex flex-col gap-4">
          <AnimatePresence mode="popLayout">
            {items.map((item) => (
              <motion.div
                key={`${item.productId}-${item.size}-${item.color}`}
                layout
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, x: -100 }}
                transition={{ duration: 0.3 }}
                className="flex gap-4 rounded-lg border border-border bg-card p-4"
              >
                <Link href={`/product/${item.slug}`} className="relative size-24 shrink-0 overflow-hidden rounded-md bg-secondary sm:size-28">
                  <Image src={item.image} alt={item.name} fill className="object-cover" sizes="112px" />
                </Link>
                <div className="flex flex-1 flex-col justify-between min-w-0">
                  <div className="flex items-start justify-between gap-2">
                    <div className="min-w-0">
                      <Link href={`/product/${item.slug}`} className="text-sm font-semibold text-foreground hover:underline underline-offset-4 truncate block">
                        {item.name}
                      </Link>
                      <p className="mt-0.5 text-xs text-muted-foreground">
                        {item.size} / {item.color}
                      </p>
                    </div>
                    <button
                      onClick={() => {
                        removeItem(item.productId, item.size, item.color)
                        toast.success("Item removed from cart")
                      }}
                      className="p-1 text-muted-foreground hover:text-destructive transition-colors shrink-0"
                      aria-label={`Remove ${item.name}`}
                    >
                      <Trash2 className="size-4" />
                    </button>
                  </div>
                  <div className="mt-3 flex items-center justify-between">
                    <div className="flex items-center gap-0">
                      <button
                        onClick={() => updateQuantity(item.productId, item.size, item.color, item.quantity - 1)}
                        className="flex size-8 items-center justify-center rounded-l-md border border-input bg-card text-foreground hover:bg-secondary transition-colors"
                        aria-label="Decrease quantity"
                      >
                        <Minus className="size-3" />
                      </button>
                      <div className="flex h-8 w-10 items-center justify-center border-y border-input bg-card text-xs font-medium text-foreground">
                        {item.quantity}
                      </div>
                      <button
                        onClick={() => updateQuantity(item.productId, item.size, item.color, item.quantity + 1)}
                        className="flex size-8 items-center justify-center rounded-r-md border border-input bg-card text-foreground hover:bg-secondary transition-colors"
                        aria-label="Increase quantity"
                      >
                        <Plus className="size-3" />
                      </button>
                    </div>
                    <p className="text-sm font-semibold text-foreground">{formatPrice(item.price * item.quantity)}</p>
                  </div>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </div>

        {/* Order Summary */}
        <div className="lg:sticky lg:top-24">
          <div className="rounded-lg border border-border bg-card p-6">
            <h2 className="text-lg font-bold text-foreground">Order Summary</h2>

            {/* Promo Code */}
            <div className="mt-5">
              {promoCode ? (
                <div className="flex items-center justify-between rounded-md bg-secondary px-3 py-2">
                  <div className="flex items-center gap-2">
                    <Tag className="size-4 text-accent" />
                    <span className="text-sm font-medium text-foreground">{promoCode}</span>
                    <span className="text-xs text-muted-foreground">(-{promoDiscount}%)</span>
                  </div>
                  <button onClick={removePromo} className="p-1 text-muted-foreground hover:text-foreground" aria-label="Remove promo code">
                    <X className="size-3.5" />
                  </button>
                </div>
              ) : (
                <div className="flex gap-2">
                  <input
                    type="text"
                    placeholder="Promo code"
                    value={promoInput}
                    onChange={(e) => setPromoInput(e.target.value)}
                    onKeyDown={(e) => e.key === "Enter" && handleApplyPromo()}
                    className="flex-1 rounded-md border border-input bg-secondary px-3 py-2 text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-ring"
                  />
                  <button
                    onClick={handleApplyPromo}
                    className="rounded-md bg-secondary px-4 py-2 text-sm font-medium text-foreground border border-input hover:bg-secondary/80 transition-colors"
                  >
                    Apply
                  </button>
                </div>
              )}
            </div>

            {/* Shipping */}
            <div className="mt-5">
              <label className="text-xs font-semibold uppercase tracking-wider text-foreground">Delivery</label>
              <div className="mt-2 flex flex-col gap-2">
                <button
                  onClick={() => setDeliveryMethod("delivery")}
                  className={`flex items-center gap-3 rounded-md border p-3 text-left transition-colors ${
                    deliveryMethod === "delivery" ? "border-foreground bg-secondary" : "border-input"
                  }`}
                >
                  <Truck className="size-4 text-muted-foreground shrink-0" />
                  <div className="flex-1">
                    <p className="text-sm font-medium text-foreground">Standard Delivery</p>
                    <p className="text-xs text-muted-foreground">2-5 business days</p>
                  </div>
                  <p className="text-sm font-medium text-foreground">
                    {subtotal >= SHIPPING_FREE_THRESHOLD ? "Free" : formatPrice(SHIPPING_STANDARD)}
                  </p>
                </button>
                <button
                  onClick={() => setDeliveryMethod("pickup")}
                  className={`flex items-center gap-3 rounded-md border p-3 text-left transition-colors ${
                    deliveryMethod === "pickup" ? "border-foreground bg-secondary" : "border-input"
                  }`}
                >
                  <MapPin className="size-4 text-muted-foreground shrink-0" />
                  <div className="flex-1">
                    <p className="text-sm font-medium text-foreground">Pickup</p>
                    <p className="text-xs text-muted-foreground">Johannesburg, Cape Town</p>
                  </div>
                  <p className="text-sm font-medium text-foreground">Free</p>
                </button>
              </div>
            </div>

            {/* Totals */}
            <div className="mt-6 flex flex-col gap-2 border-t border-border pt-4">
              <div className="flex justify-between text-sm">
                <span className="text-muted-foreground">Subtotal</span>
                <span className="text-foreground">{formatPrice(subtotal)}</span>
              </div>
              {discount > 0 && (
                <div className="flex justify-between text-sm">
                  <span className="text-accent">Discount (-{promoDiscount}%)</span>
                  <span className="text-accent">-{formatPrice(discount)}</span>
                </div>
              )}
              <div className="flex justify-between text-sm">
                <span className="text-muted-foreground">Shipping</span>
                <span className="text-foreground">{shippingCost === 0 ? "Free" : formatPrice(shippingCost)}</span>
              </div>
              <div className="mt-2 flex justify-between border-t border-border pt-3">
                <span className="text-base font-bold text-foreground">Total</span>
                <span className="text-base font-bold text-foreground">{formatPrice(total)}</span>
              </div>
            </div>

            <Link
              href="/checkout"
              className="mt-6 flex w-full items-center justify-center gap-2 rounded-md bg-foreground py-3.5 text-sm font-semibold text-background transition-colors hover:bg-foreground/90"
            >
              Checkout
              <ArrowRight className="size-4" />
            </Link>

            <Link
              href="/shop"
              className="mt-3 flex w-full items-center justify-center text-sm font-medium text-muted-foreground hover:text-foreground transition-colors"
            >
              Continue Shopping
            </Link>
          </div>
        </div>
      </div>
    </div>
  )
}
