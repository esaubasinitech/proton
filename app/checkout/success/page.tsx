"use client"

import { Suspense } from "react"
import Link from "next/link"
import { useSearchParams } from "next/navigation"
import { motion } from "framer-motion"
import { CheckCircle, Package, ArrowRight } from "lucide-react"

function SuccessContent() {
  const searchParams = useSearchParams()
  const orderNumber = searchParams.get("order") || "PRN-XXXXX"

  return (
    <div className="mx-auto flex max-w-lg flex-col items-center px-4 py-20 text-center lg:px-6 lg:py-32">
      <motion.div
        initial={{ scale: 0 }}
        animate={{ scale: 1 }}
        transition={{ type: "spring", duration: 0.6 }}
        className="flex size-20 items-center justify-center rounded-full bg-success"
      >
        <CheckCircle className="size-10 text-success-foreground" />
      </motion.div>

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.3, duration: 0.5 }}
      >
        <h1 className="mt-8 text-3xl font-bold tracking-tight text-foreground">Order Confirmed!</h1>
        <p className="mt-3 text-sm text-muted-foreground leading-relaxed">
          Thank you for your order. We will send you an email confirmation with your order details shortly.
        </p>

        <div className="mt-8 rounded-lg border border-border bg-card p-6">
          <div className="flex items-center justify-center gap-3">
            <Package className="size-5 text-muted-foreground" />
            <div>
              <p className="text-xs uppercase tracking-wider text-muted-foreground">Order Number</p>
              <p className="text-lg font-bold text-foreground">{orderNumber}</p>
            </div>
          </div>
        </div>

        <div className="mt-6 flex flex-col gap-2 rounded-lg bg-secondary p-4 text-left">
          <h3 className="text-sm font-semibold text-foreground">What happens next?</h3>
          <ul className="flex flex-col gap-1.5 text-sm text-muted-foreground">
            <li>1. You will receive an email confirmation</li>
            <li>2. Your order will be prepared within 24 hours</li>
            <li>3. You will receive a tracking number once shipped</li>
          </ul>
        </div>

        <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:justify-center">
          <Link
            href="/account"
            className="inline-flex items-center justify-center gap-2 rounded-md bg-foreground px-6 py-3 text-sm font-semibold text-background transition-colors hover:bg-foreground/90"
          >
            View Order
          </Link>
          <Link
            href="/shop"
            className="inline-flex items-center justify-center gap-2 rounded-md border border-input px-6 py-3 text-sm font-medium text-foreground transition-colors hover:bg-secondary"
          >
            Continue Shopping
            <ArrowRight className="size-4" />
          </Link>
        </div>
      </motion.div>
    </div>
  )
}

export default function CheckoutSuccessPage() {
  return (
    <Suspense fallback={
      <div className="mx-auto flex max-w-lg flex-col items-center px-4 py-20 text-center">
        <div className="size-20 rounded-full bg-secondary animate-pulse" />
        <div className="mt-8 h-8 w-64 rounded bg-secondary animate-pulse" />
        <div className="mt-3 h-4 w-48 rounded bg-secondary animate-pulse" />
      </div>
    }>
      <SuccessContent />
    </Suspense>
  )
}
