"use client"

import Link from "next/link"
import Image from "next/image"
import { motion } from "framer-motion"
import type { Product } from "@/lib/types"
import { formatPrice } from "@/lib/products"
import { Badge } from "@/components/ui/badge"

export function ProductCard({ product, index = 0 }: { product: Product; index?: number }) {
  const hasDiscount = product.compareAtPrice && product.compareAtPrice > product.price
  const isNew = product.tags.includes("new")
  const isSale = product.tags.includes("sale")
  const isLimited = product.tags.includes("limited")

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4, delay: index * 0.05 }}
    >
      <Link href={`/product/${product.slug}`} className="group block">
        <div className="relative aspect-[3/4] overflow-hidden rounded-lg bg-secondary">
          <Image
            src={product.images[0]}
            alt={product.name}
            fill
            className="object-cover transition-transform duration-500 group-hover:scale-105"
            sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 25vw"
          />
          <div className="absolute top-3 left-3 flex flex-col gap-1.5">
            {isNew && (
              <Badge className="bg-foreground text-background text-[10px] uppercase tracking-wider font-semibold">New</Badge>
            )}
            {isSale && (
              <Badge className="bg-accent text-accent-foreground text-[10px] uppercase tracking-wider font-semibold">Sale</Badge>
            )}
            {isLimited && (
              <Badge variant="outline" className="bg-background/80 backdrop-blur-sm text-foreground text-[10px] uppercase tracking-wider font-semibold">Limited</Badge>
            )}
          </div>
        </div>
        <div className="mt-3">
          <p className="text-xs uppercase tracking-wider text-muted-foreground">{product.category}</p>
          <h3 className="mt-1 text-sm font-medium text-foreground group-hover:underline underline-offset-4">{product.name}</h3>
          <div className="mt-1 flex items-center gap-2">
            <p className="text-sm font-semibold text-foreground">{formatPrice(product.price)}</p>
            {hasDiscount && (
              <p className="text-sm text-muted-foreground line-through">{formatPrice(product.compareAtPrice!)}</p>
            )}
          </div>
          <div className="mt-2 flex gap-1.5">
            {product.colors.slice(0, 4).map((color) => (
              <span
                key={color}
                className="size-3 rounded-full border border-border"
                style={{
                  backgroundColor:
                    color.toLowerCase() === "black" ? "#111"
                    : color.toLowerCase() === "white" ? "#f5f5f0"
                    : color.toLowerCase() === "olive" ? "#556b2f"
                    : color.toLowerCase() === "navy" ? "#001f3f"
                    : color.toLowerCase() === "sand" ? "#c2b280"
                    : color.toLowerCase() === "charcoal" ? "#36454f"
                    : color.toLowerCase() === "grey" || color.toLowerCase() === "grey melange" ? "#808080"
                    : color.toLowerCase() === "cream" ? "#fffdd0"
                    : color.toLowerCase() === "khaki" ? "#c3b091"
                    : color.toLowerCase() === "forest green" ? "#228b22"
                    : color.toLowerCase() === "brown" ? "#8b4513"
                    : "#ccc",
                }}
                title={color}
              />
            ))}
            {product.colors.length > 4 && (
              <span className="text-[10px] text-muted-foreground">+{product.colors.length - 4}</span>
            )}
          </div>
        </div>
      </Link>
    </motion.div>
  )
}
