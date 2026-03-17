import Link from "next/link"
import { ArrowLeft, Truck, Clock, MapPin, Package } from "lucide-react"
import type { Metadata } from "next"

export const metadata: Metadata = {
  title: "Shipping Info | Pronto",
  description: "Shipping rates, delivery times, and nationwide delivery information for Pronto streetwear.",
}

const shippingZones = [
  { zone: "Gauteng", standard: "2-3 business days", express: "Next day", standardRate: "R 60", expressRate: "R 120" },
  { zone: "Western Cape", standard: "3-5 business days", express: "1-2 business days", standardRate: "R 70", expressRate: "R 140" },
  { zone: "KwaZulu-Natal", standard: "3-5 business days", express: "1-2 business days", standardRate: "R 70", expressRate: "R 140" },
  { zone: "Other Provinces", standard: "4-7 business days", express: "2-3 business days", standardRate: "R 80", expressRate: "R 150" },
]

export default function ShippingPage() {
  return (
    <div className="mx-auto max-w-3xl px-4 py-8 lg:px-6 lg:py-12">
      <Link
        href="/"
        className="inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground transition-colors mb-8"
      >
        <ArrowLeft className="size-4" />
        Back to Home
      </Link>

      <h1 className="text-3xl font-bold tracking-tight text-foreground">Shipping Information</h1>
      <p className="mt-3 text-muted-foreground leading-relaxed">
        We deliver nationwide across South Africa. Here is everything you need to know about our shipping options.
      </p>

      {/* Highlights */}
      <div className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-3">
        {[
          { icon: Truck, title: "Nationwide", desc: "Delivery across all 9 provinces" },
          { icon: Clock, title: "Fast Shipping", desc: "Express next-day in Gauteng" },
          { icon: Package, title: "Free Over R1,000", desc: "Free standard shipping on large orders" },
        ].map(({ icon: Icon, title, desc }) => (
          <div key={title} className="rounded-xl border border-border bg-card p-5">
            <Icon className="size-5 text-accent" />
            <h3 className="mt-3 text-sm font-semibold text-foreground">{title}</h3>
            <p className="mt-1 text-xs text-muted-foreground">{desc}</p>
          </div>
        ))}
      </div>

      {/* Shipping Rates Table */}
      <section className="mt-10">
        <h2 className="text-xl font-semibold text-foreground mb-4">Shipping Rates & Times</h2>
        <div className="rounded-xl border border-border overflow-hidden">
          <table className="w-full text-sm">
            <thead>
              <tr className="bg-secondary text-muted-foreground">
                <th className="px-4 py-3 text-left font-medium">Zone</th>
                <th className="px-4 py-3 text-left font-medium">Standard</th>
                <th className="px-4 py-3 text-left font-medium">Express</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-border">
              {shippingZones.map((zone) => (
                <tr key={zone.zone} className="bg-card">
                  <td className="px-4 py-3">
                    <p className="font-medium text-foreground">{zone.zone}</p>
                  </td>
                  <td className="px-4 py-3">
                    <p className="text-foreground">{zone.standardRate}</p>
                    <p className="text-xs text-muted-foreground">{zone.standard}</p>
                  </td>
                  <td className="px-4 py-3">
                    <p className="text-foreground">{zone.expressRate}</p>
                    <p className="text-xs text-muted-foreground">{zone.express}</p>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      {/* Collection */}
      <section className="mt-10">
        <h2 className="text-xl font-semibold text-foreground mb-3">In-Store Collection</h2>
        <div className="rounded-xl border border-border bg-card p-6">
          <div className="flex items-start gap-3">
            <MapPin className="size-5 text-accent mt-0.5 shrink-0" />
            <div>
              <p className="font-medium text-foreground">Pronto Store</p>
              <p className="mt-1 text-sm text-muted-foreground leading-relaxed">
                123 Braamfontein Road, Johannesburg, 2001
              </p>
              <p className="mt-2 text-sm text-muted-foreground">
                Available for collection within 24 hours of order confirmation. Free of charge.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="mt-10">
        <h2 className="text-xl font-semibold text-foreground mb-4">Common Questions</h2>
        <div className="flex flex-col gap-4">
          {[
            {
              q: "How do I track my order?",
              a: "Once your order ships, you will receive an SMS and email with tracking info. You can also check your order status on your Account page.",
            },
            {
              q: "Do you deliver on weekends?",
              a: "Our courier partners deliver Monday to Friday. Express orders placed before 12pm may arrive the same day in Gauteng.",
            },
            {
              q: "What if I am not home for delivery?",
              a: "The courier will attempt delivery twice. After the second attempt, your parcel will be held at the nearest collection point for 5 business days.",
            },
          ].map(({ q, a }) => (
            <div key={q} className="rounded-xl border border-border bg-card p-5">
              <h3 className="font-medium text-foreground">{q}</h3>
              <p className="mt-2 text-sm text-muted-foreground leading-relaxed">{a}</p>
            </div>
          ))}
        </div>
      </section>
    </div>
  )
}
