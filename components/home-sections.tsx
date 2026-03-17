"use client"

import Link from "next/link"
import Image from "next/image"
import { motion } from "framer-motion"
import { ArrowRight, Truck, RotateCcw, ShieldCheck, Zap } from "lucide-react"
import { getFeaturedProducts, categories } from "@/lib/products"
import { ProductCard } from "@/components/product-card"
import { NewsletterForm } from "@/components/newsletter-form"

const categoryImages: Record<string, string> = {
  Streetwear: "https://images.unsplash.com/photo-1624378439575-d8705ad7ae80?w=600&q=80",
  Hoodies: "https://images.unsplash.com/photo-1556821840-3a63f95609a7?w=600&q=80",
  Tees: "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=600&q=80",
  Caps: "https://images.unsplash.com/photo-1521369909029-2afed882baee?w=600&q=80",
  Accessories: "https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=600&q=80",
}

const perks = [
  { icon: Truck, title: "Free Shipping", description: "On orders over R500 nationwide" },
  { icon: RotateCcw, title: "Easy Returns", description: "30-day hassle-free returns" },
  { icon: ShieldCheck, title: "Secure Payment", description: "SSL encrypted checkout" },
  { icon: Zap, title: "Fast Delivery", description: "2-5 business days in SA" },
]

export function HeroSection() {
  return (
    <section className="relative overflow-hidden bg-foreground text-background">
      <div className="mx-auto grid max-w-7xl lg:grid-cols-2">
        <div className="flex flex-col justify-center px-6 py-20 lg:px-12 lg:py-32">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <p className="text-xs uppercase tracking-[0.3em] text-background/60 font-medium">New Collection 2026</p>
            <h1 className="mt-4 text-4xl font-bold tracking-tight leading-[1.1] sm:text-5xl lg:text-6xl text-balance">
              Streetwear for the culture
            </h1>
            <p className="mt-5 max-w-md text-base leading-relaxed text-background/70">
              Premium South African streetwear. Bold design meets quality craftsmanship. Made for those who move different.
            </p>
            <div className="mt-8 flex flex-wrap gap-4">
              <Link
                href="/shop"
                className="inline-flex items-center gap-2 rounded-md bg-background px-6 py-3 text-sm font-semibold text-foreground transition-colors hover:bg-background/90"
              >
                Shop New Arrivals
                <ArrowRight className="size-4" />
              </Link>
              <Link
                href="/shop"
                className="inline-flex items-center gap-2 rounded-md border border-background/30 px-6 py-3 text-sm font-semibold text-background transition-colors hover:bg-background/10"
              >
                View All
              </Link>
            </div>
          </motion.div>
        </div>
        <div className="relative min-h-[400px] lg:min-h-[600px]">
          <Image
            src="/images/hero.jpg"
            alt="Pronto streetwear collection"
            fill
            className="object-cover"
            priority
            sizes="(max-width: 1024px) 100vw, 50vw"
          />
        </div>
      </div>
    </section>
  )
}

export function CategoriesSection() {
  return (
    <section className="mx-auto max-w-7xl px-4 py-16 lg:px-6 lg:py-24">
      <div className="flex items-end justify-between">
        <div>
          <p className="text-xs uppercase tracking-[0.3em] text-muted-foreground font-medium">Browse</p>
          <h2 className="mt-2 text-2xl font-bold tracking-tight text-foreground lg:text-3xl">Shop by Category</h2>
        </div>
        <Link href="/shop" className="hidden text-sm font-medium text-foreground underline underline-offset-4 hover:text-muted-foreground sm:inline-flex items-center gap-1">
          View All <ArrowRight className="size-3.5" />
        </Link>
      </div>
      <div className="mt-8 grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-5 lg:gap-4">
        {categories.map((category, i) => (
          <motion.div
            key={category}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4, delay: i * 0.08 }}
          >
            <Link
              href={`/shop?category=${category}`}
              className="group relative block aspect-[3/4] overflow-hidden rounded-lg"
            >
              <Image
                src={categoryImages[category] || ""}
                alt={category}
                fill
                className="object-cover transition-transform duration-500 group-hover:scale-105"
                sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 20vw"
              />
              <div className="absolute inset-0 bg-foreground/40 transition-colors group-hover:bg-foreground/50" />
              <div className="absolute inset-x-0 bottom-0 p-4">
                <h3 className="text-sm font-semibold uppercase tracking-wider text-background">{category}</h3>
              </div>
            </Link>
          </motion.div>
        ))}
      </div>
    </section>
  )
}

export function FeaturedSection() {
  const featured = getFeaturedProducts()

  return (
    <section className="mx-auto max-w-7xl px-4 py-16 lg:px-6 lg:py-24">
      <div className="flex items-end justify-between">
        <div>
          <p className="text-xs uppercase tracking-[0.3em] text-muted-foreground font-medium">Curated</p>
          <h2 className="mt-2 text-2xl font-bold tracking-tight text-foreground lg:text-3xl">Featured Products</h2>
        </div>
        <Link href="/shop" className="hidden text-sm font-medium text-foreground underline underline-offset-4 hover:text-muted-foreground sm:inline-flex items-center gap-1">
          Shop All <ArrowRight className="size-3.5" />
        </Link>
      </div>
      <div className="mt-8 grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4 lg:gap-6">
        {featured.map((product, i) => (
          <ProductCard key={product.id} product={product} index={i} />
        ))}
      </div>
    </section>
  )
}

export function CollectionBanner() {
  return (
    <section className="relative mx-auto max-w-7xl overflow-hidden rounded-none px-4 lg:px-6">
      <div className="relative overflow-hidden rounded-xl bg-foreground">
        <div className="grid lg:grid-cols-2">
          <div className="flex flex-col justify-center px-8 py-16 lg:px-16 lg:py-24">
            <p className="text-xs uppercase tracking-[0.3em] text-background/60 font-medium">Limited Drop</p>
            <h2 className="mt-3 text-3xl font-bold tracking-tight text-background lg:text-4xl text-balance">
              Varsity Collection
            </h2>
            <p className="mt-4 max-w-md text-sm leading-relaxed text-background/70">
              Premium bomber jackets, varsity sweats, and more. Limited quantities. Once they are gone, they are gone.
            </p>
            <Link
              href="/shop?category=Streetwear"
              className="mt-8 inline-flex w-fit items-center gap-2 rounded-md bg-background px-6 py-3 text-sm font-semibold text-foreground transition-colors hover:bg-background/90"
            >
              Shop the Drop
              <ArrowRight className="size-4" />
            </Link>
          </div>
          <div className="relative min-h-[300px] lg:min-h-[400px]">
            <Image
              src="/images/collection.jpg"
              alt="Varsity Collection"
              fill
              className="object-cover"
              sizes="(max-width: 1024px) 100vw, 50vw"
            />
          </div>
        </div>
      </div>
    </section>
  )
}

export function PerksSection() {
  return (
    <section className="border-t border-border bg-card">
      <div className="mx-auto grid max-w-7xl grid-cols-2 gap-8 px-4 py-12 lg:grid-cols-4 lg:px-6 lg:py-16">
        {perks.map((perk, i) => (
          <motion.div
            key={perk.title}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4, delay: i * 0.1 }}
            className="flex flex-col items-center text-center"
          >
            <div className="flex size-12 items-center justify-center rounded-full bg-secondary">
              <perk.icon className="size-5 text-foreground" />
            </div>
            <h3 className="mt-4 text-sm font-semibold text-foreground">{perk.title}</h3>
            <p className="mt-1 text-xs text-muted-foreground leading-relaxed">{perk.description}</p>
          </motion.div>
        ))}
      </div>
    </section>
  )
}

export function NewsletterSection() {
  return (
    <section className="mx-auto max-w-7xl px-4 py-16 lg:px-6 lg:py-24">
      <div className="mx-auto max-w-xl text-center">
        <p className="text-xs uppercase tracking-[0.3em] text-muted-foreground font-medium">Stay Updated</p>
        <h2 className="mt-2 text-2xl font-bold tracking-tight text-foreground lg:text-3xl">Join the Movement</h2>
        <p className="mt-3 text-sm text-muted-foreground leading-relaxed">
          Get early access to drops, exclusive discounts, and street style inspiration straight to your inbox.
        </p>
        <div className="mt-8">
          <NewsletterForm />
        </div>
      </div>
    </section>
  )
}
