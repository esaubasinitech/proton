"use client"

import { useState } from "react"
import Link from "next/link"
import { Package, Truck, CheckCircle, Clock, ChevronRight, User, MapPin, ShoppingBag, ArrowLeft } from "lucide-react"
import { useOrderStore } from "@/lib/store"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"

const statusConfig: Record<string, { icon: typeof Package; label: string; color: string }> = {
  confirmed: { icon: Clock, label: "Confirmed", color: "bg-accent text-accent-foreground" },
  processing: { icon: Package, label: "Processing", color: "bg-accent text-accent-foreground" },
  shipped: { icon: Truck, label: "Shipped", color: "bg-primary text-primary-foreground" },
  delivered: { icon: CheckCircle, label: "Delivered", color: "bg-success text-success-foreground" },
}

type Tab = "orders" | "profile" | "addresses"

export default function AccountPage() {
  const [activeTab, setActiveTab] = useState<Tab>("orders")
  const orders = useOrderStore((s) => s.orders)

  const tabs = [
    { id: "orders" as Tab, label: "Orders", icon: ShoppingBag },
    { id: "profile" as Tab, label: "Profile", icon: User },
    { id: "addresses" as Tab, label: "Addresses", icon: MapPin },
  ]

  return (
    <div className="mx-auto max-w-7xl px-4 py-8 lg:px-6 lg:py-12">
      <Link
        href="/"
        className="inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground transition-colors mb-6"
      >
        <ArrowLeft className="size-4" />
        Back to Home
      </Link>

      <h1 className="text-3xl font-bold tracking-tight text-foreground">My Account</h1>
      <p className="mt-2 text-muted-foreground">Manage your orders and account details.</p>

      <div className="mt-8 flex flex-col gap-8 lg:flex-row">
        {/* Sidebar Tabs */}
        <aside className="w-full lg:w-56 shrink-0">
          <nav className="flex lg:flex-col gap-1">
            {tabs.map(({ id, label, icon: Icon }) => (
              <button
                key={id}
                onClick={() => setActiveTab(id)}
                className={`flex items-center gap-3 rounded-lg px-4 py-3 text-sm font-medium transition-colors w-full text-left ${
                  activeTab === id
                    ? "bg-primary text-primary-foreground"
                    : "text-muted-foreground hover:bg-secondary hover:text-foreground"
                }`}
              >
                <Icon className="size-4" />
                {label}
              </button>
            ))}
          </nav>
        </aside>

        {/* Content */}
        <div className="flex-1 min-w-0">
          {activeTab === "orders" && (
            <div>
              <h2 className="text-lg font-semibold text-foreground mb-4">Order History</h2>
              {orders.length === 0 ? (
                <div className="rounded-xl border border-border bg-card p-12 text-center">
                  <ShoppingBag className="size-12 mx-auto text-muted-foreground/40" />
                  <h3 className="mt-4 text-lg font-semibold text-foreground">No orders yet</h3>
                  <p className="mt-2 text-sm text-muted-foreground">
                    Your order history will appear here once you make a purchase.
                  </p>
                  <Button asChild className="mt-6">
                    <Link href="/shop">Start Shopping</Link>
                  </Button>
                </div>
              ) : (
                <div className="flex flex-col gap-4">
                  {orders.map((order) => {
                    const config = statusConfig[order.status] || statusConfig.confirmed
                    const StatusIcon = config.icon
                    return (
                      <div
                        key={order.id}
                        className="rounded-xl border border-border bg-card p-6 hover:border-foreground/20 transition-colors"
                      >
                        <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
                          <div>
                            <div className="flex items-center gap-3">
                              <p className="font-semibold text-foreground">#{order.orderNumber}</p>
                              <Badge variant="secondary" className={`${config.color} gap-1`}>
                                <StatusIcon className="size-3" />
                                {config.label}
                              </Badge>
                            </div>
                            <p className="mt-1 text-sm text-muted-foreground">
                              {new Date(order.createdAt).toLocaleDateString("en-ZA", {
                                year: "numeric",
                                month: "long",
                                day: "numeric",
                              })}
                            </p>
                          </div>
                          <p className="text-lg font-bold text-foreground">
                            R {order.total.toFixed(2)}
                          </p>
                        </div>

                        <div className="mt-4 flex flex-wrap gap-3">
                          {order.items.map((item, idx) => (
                            <div
                              key={idx}
                              className="flex items-center gap-3 rounded-lg bg-secondary px-3 py-2"
                            >
                              <img
                                src={item.image}
                                alt={item.name}
                                className="size-10 rounded-md object-cover"
                              />
                              <div>
                                <p className="text-sm font-medium text-foreground">{item.name}</p>
                                <p className="text-xs text-muted-foreground">
                                  {item.size} / {item.color} x{item.quantity}
                                </p>
                              </div>
                            </div>
                          ))}
                        </div>
                      </div>
                    )
                  })}
                </div>
              )}
            </div>
          )}

          {activeTab === "profile" && (
            <div>
              <h2 className="text-lg font-semibold text-foreground mb-4">Profile</h2>
              <div className="rounded-xl border border-border bg-card p-8">
                <div className="flex items-center gap-4 mb-8">
                  <div className="size-16 rounded-full bg-primary flex items-center justify-center">
                    <User className="size-7 text-primary-foreground" />
                  </div>
                  <div>
                    <h3 className="text-lg font-semibold text-foreground">Guest User</h3>
                    <p className="text-sm text-muted-foreground">No account linked</p>
                  </div>
                </div>
                <div className="flex flex-col gap-4">
                  <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                    <div>
                      <label className="text-xs font-medium uppercase tracking-wider text-muted-foreground">
                        Full Name
                      </label>
                      <input
                        type="text"
                        placeholder="Enter your name"
                        className="mt-1.5 w-full rounded-lg border border-input bg-background px-4 py-2.5 text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-ring"
                      />
                    </div>
                    <div>
                      <label className="text-xs font-medium uppercase tracking-wider text-muted-foreground">
                        Email
                      </label>
                      <input
                        type="email"
                        placeholder="Enter your email"
                        className="mt-1.5 w-full rounded-lg border border-input bg-background px-4 py-2.5 text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-ring"
                      />
                    </div>
                    <div>
                      <label className="text-xs font-medium uppercase tracking-wider text-muted-foreground">
                        Phone
                      </label>
                      <input
                        type="tel"
                        placeholder="+27"
                        className="mt-1.5 w-full rounded-lg border border-input bg-background px-4 py-2.5 text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-ring"
                      />
                    </div>
                  </div>
                  <Button className="w-fit mt-2">Save Changes</Button>
                </div>
              </div>
            </div>
          )}

          {activeTab === "addresses" && (
            <div>
              <h2 className="text-lg font-semibold text-foreground mb-4">Saved Addresses</h2>
              <div className="rounded-xl border border-border bg-card p-12 text-center">
                <MapPin className="size-12 mx-auto text-muted-foreground/40" />
                <h3 className="mt-4 text-lg font-semibold text-foreground">No saved addresses</h3>
                <p className="mt-2 text-sm text-muted-foreground">
                  Addresses you use during checkout will appear here.
                </p>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}
