import Link from "next/link"
import { ArrowLeft, RotateCcw, Clock, CheckCircle, XCircle } from "lucide-react"
import type { Metadata } from "next"

export const metadata: Metadata = {
  title: "Returns & Exchanges | Pronto",
  description: "Return and exchange policy for Pronto streetwear. 14-day hassle-free returns on all orders.",
}

export default function ReturnsPage() {
  return (
    <div className="mx-auto max-w-3xl px-4 py-8 lg:px-6 lg:py-12">
      <Link
        href="/"
        className="inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground transition-colors mb-8"
      >
        <ArrowLeft className="size-4" />
        Back to Home
      </Link>

      <h1 className="text-3xl font-bold tracking-tight text-foreground">Returns & Exchanges</h1>
      <p className="mt-3 text-muted-foreground leading-relaxed">
        Not happy with your purchase? We make returns easy. Here is our policy and how to get started.
      </p>

      {/* Policy Highlights */}
      <div className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-3">
        {[
          { icon: RotateCcw, title: "14-Day Returns", desc: "From date of delivery" },
          { icon: Clock, title: "Fast Refunds", desc: "Processed within 5-7 days" },
          { icon: CheckCircle, title: "Free Exchanges", desc: "On size & color swaps" },
        ].map(({ icon: Icon, title, desc }) => (
          <div key={title} className="rounded-xl border border-border bg-card p-5">
            <Icon className="size-5 text-accent" />
            <h3 className="mt-3 text-sm font-semibold text-foreground">{title}</h3>
            <p className="mt-1 text-xs text-muted-foreground">{desc}</p>
          </div>
        ))}
      </div>

      {/* What qualifies */}
      <section className="mt-10">
        <h2 className="text-xl font-semibold text-foreground mb-4">What Qualifies for a Return?</h2>
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          <div className="rounded-xl border border-border bg-card p-5">
            <div className="flex items-center gap-2 mb-3">
              <CheckCircle className="size-4 text-success" />
              <h3 className="text-sm font-semibold text-foreground">Eligible</h3>
            </div>
            <ul className="flex flex-col gap-2 text-sm text-muted-foreground">
              <li>Unworn items with original tags</li>
              <li>Items in original packaging</li>
              <li>Returned within 14 days of delivery</li>
              <li>Defective or damaged products</li>
              <li>Wrong item received</li>
            </ul>
          </div>
          <div className="rounded-xl border border-border bg-card p-5">
            <div className="flex items-center gap-2 mb-3">
              <XCircle className="size-4 text-destructive" />
              <h3 className="text-sm font-semibold text-foreground">Not Eligible</h3>
            </div>
            <ul className="flex flex-col gap-2 text-sm text-muted-foreground">
              <li>Worn or washed items</li>
              <li>Items without original tags</li>
              <li>Sale or clearance items (final sale)</li>
              <li>Underwear and socks (hygiene)</li>
              <li>Gift cards</li>
            </ul>
          </div>
        </div>
      </section>

      {/* How to return */}
      <section className="mt-10">
        <h2 className="text-xl font-semibold text-foreground mb-4">How to Return</h2>
        <div className="flex flex-col gap-0">
          {[
            { step: "1", title: "Request a Return", desc: "Email us at returns@pronto.co.za with your order number and reason for return." },
            { step: "2", title: "Pack Your Item", desc: "Place the item in its original packaging with all tags attached. Include the return slip from your order." },
            { step: "3", title: "Ship or Drop Off", desc: "Use the prepaid return label we send you, or drop off at our Braamfontein store." },
            { step: "4", title: "Get Your Refund", desc: "Once we receive and inspect your item, we will process your refund within 5-7 business days." },
          ].map(({ step, title, desc }, idx) => (
            <div key={step} className="flex gap-4">
              <div className="flex flex-col items-center">
                <div className="size-8 rounded-full bg-primary text-primary-foreground flex items-center justify-center text-sm font-bold shrink-0">
                  {step}
                </div>
                {idx < 3 && <div className="w-px flex-1 bg-border my-1" />}
              </div>
              <div className="pb-6">
                <h3 className="font-medium text-foreground">{title}</h3>
                <p className="mt-1 text-sm text-muted-foreground leading-relaxed">{desc}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Exchanges */}
      <section className="mt-6">
        <h2 className="text-xl font-semibold text-foreground mb-3">Exchanges</h2>
        <div className="rounded-xl border border-border bg-card p-6">
          <p className="text-sm text-muted-foreground leading-relaxed">
            Need a different size or colour? We offer free exchanges on all full-price items. Simply email
            us at{" "}
            <a href="mailto:returns@pronto.co.za" className="text-foreground underline underline-offset-2">
              returns@pronto.co.za
            </a>{" "}
            with your order number and the preferred size/colour. We will ship the replacement as soon
            as we receive your original item back.
          </p>
        </div>
      </section>

      {/* Contact */}
      <section className="mt-10 rounded-xl border border-border bg-secondary p-6 text-center">
        <h2 className="text-lg font-semibold text-foreground">Need Help?</h2>
        <p className="mt-2 text-sm text-muted-foreground">
          Contact us at{" "}
          <a href="mailto:support@pronto.co.za" className="text-foreground underline underline-offset-2">
            support@pronto.co.za
          </a>{" "}
          or WhatsApp us on +27 12 345 6789.
        </p>
      </section>
    </div>
  )
}
