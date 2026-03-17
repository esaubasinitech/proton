"use client"

import { useState } from "react"
import { useRouter } from "next/navigation"
import Image from "next/image"
import Link from "next/link"
import { motion, AnimatePresence } from "framer-motion"
import {
  ChevronLeft,
  User,
  Truck,
  CreditCard,
  ClipboardCheck,
  MapPin,
  Check,
} from "lucide-react"
import { useForm } from "react-hook-form"
import { zodResolver } from "@hookform/resolvers/zod"
import { z } from "zod"
import { useCartStore, useOrderStore } from "@/lib/store"
import { formatPrice } from "@/lib/products"
import { toast } from "sonner"
import type { Order } from "@/lib/types"

const customerSchema = z.object({
  name: z.string().min(2, "Name is required"),
  email: z.string().email("Valid email required"),
  phone: z.string().min(10, "Valid phone number required"),
})

const addressSchema = z.object({
  street: z.string().min(3, "Street address required"),
  city: z.string().min(2, "City required"),
  province: z.string().min(2, "Province required"),
  postalCode: z.string().min(4, "Postal code required"),
})

type CustomerData = z.infer<typeof customerSchema>
type AddressData = z.infer<typeof addressSchema>

const steps = [
  { id: 1, label: "Info", icon: User },
  { id: 2, label: "Delivery", icon: Truck },
  { id: 3, label: "Payment", icon: CreditCard },
  { id: 4, label: "Review", icon: ClipboardCheck },
]

const pickupPoints = [
  { id: "jhb", name: "Johannesburg CBD", address: "123 Main St, Johannesburg, 2000" },
  { id: "cpt", name: "Cape Town Waterfront", address: "V&A Waterfront, Cape Town, 8001" },
  { id: "dbn", name: "Durban North Beach", address: "Marine Parade, Durban, 4001" },
]

const SHIPPING_COST = 99
const SHIPPING_FREE_THRESHOLD = 500

export default function CheckoutPage() {
  const router = useRouter()
  const { items, promoDiscount, getSubtotal, clearCart } = useCartStore()
  const addOrder = useOrderStore((s) => s.addOrder)
  const [step, setStep] = useState(1)
  const [customerData, setCustomerData] = useState<CustomerData | null>(null)
  const [deliveryMethod, setDeliveryMethod] = useState<"delivery" | "pickup">("delivery")
  const [selectedPickup, setSelectedPickup] = useState(pickupPoints[0].id)
  const [addressData, setAddressData] = useState<AddressData | null>(null)
  const [paymentMethod, setPaymentMethod] = useState("card")
  const [processing, setProcessing] = useState(false)

  const subtotal = getSubtotal()
  const shippingCost = deliveryMethod === "pickup" ? 0 : subtotal >= SHIPPING_FREE_THRESHOLD ? 0 : SHIPPING_COST
  const discount = promoDiscount > 0 ? Math.round(subtotal * (promoDiscount / 100)) : 0
  const total = subtotal - discount + shippingCost

  const customerForm = useForm<CustomerData>({
    resolver: zodResolver(customerSchema),
    defaultValues: { name: "", email: "", phone: "" },
  })

  const addressForm = useForm<AddressData>({
    resolver: zodResolver(addressSchema),
    defaultValues: { street: "", city: "", province: "", postalCode: "" },
  })

  if (items.length === 0) {
    return (
      <div className="mx-auto flex max-w-7xl flex-col items-center justify-center px-4 py-24 text-center lg:px-6">
        <h1 className="text-2xl font-bold text-foreground">No items to checkout</h1>
        <p className="mt-2 text-sm text-muted-foreground">Add some items to your cart first.</p>
        <Link
          href="/shop"
          className="mt-6 inline-flex items-center gap-2 rounded-md bg-foreground px-6 py-3 text-sm font-semibold text-background"
        >
          Shop Now
        </Link>
      </div>
    )
  }

  const handleCustomerSubmit = (data: CustomerData) => {
    setCustomerData(data)
    setStep(2)
  }

  const handleDeliverySubmit = () => {
    if (deliveryMethod === "delivery") {
      addressForm.handleSubmit((data) => {
        setAddressData(data)
        setStep(3)
      })()
    } else {
      setStep(3)
    }
  }

  const handlePaymentSubmit = () => {
    setStep(4)
  }

  const handlePlaceOrder = async () => {
    setProcessing(true)

    // Simulate processing
    await new Promise((resolve) => setTimeout(resolve, 2000))

    const orderNumber = `PRN-${Date.now().toString(36).toUpperCase()}`

    const order: Order = {
      id: crypto.randomUUID(),
      orderNumber,
      items: [...items],
      subtotal,
      shipping: shippingCost,
      discount,
      total,
      customerInfo: customerData!,
      deliveryMethod,
      address: addressData || undefined,
      paymentMethod,
      createdAt: new Date().toISOString(),
      status: "confirmed",
    }

    addOrder(order)
    clearCart()
    router.push(`/checkout/success?order=${orderNumber}`)
  }

  const InputField = ({
    label,
    error,
    ...props
  }: React.InputHTMLAttributes<HTMLInputElement> & { label: string; error?: string }) => (
    <div>
      <label className="text-xs font-semibold uppercase tracking-wider text-foreground">{label}</label>
      <input
        {...props}
        className="mt-1.5 w-full rounded-md border border-input bg-secondary px-3 py-2.5 text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-ring"
      />
      {error && <p className="mt-1 text-xs text-destructive">{error}</p>}
    </div>
  )

  return (
    <div className="mx-auto max-w-4xl px-4 py-8 lg:px-6 lg:py-12">
      {/* Header */}
      <div className="flex items-center gap-4">
        <button
          onClick={() => (step > 1 ? setStep(step - 1) : router.push("/cart"))}
          className="flex size-9 items-center justify-center rounded-md border border-input hover:bg-secondary transition-colors"
          aria-label="Go back"
        >
          <ChevronLeft className="size-4 text-foreground" />
        </button>
        <h1 className="text-2xl font-bold tracking-tight text-foreground">Checkout</h1>
      </div>

      {/* Step Indicator */}
      <div className="mt-8 flex items-center justify-between">
        {steps.map((s, i) => (
          <div key={s.id} className="flex flex-1 items-center">
            <div className="flex flex-col items-center">
              <div
                className={`flex size-10 items-center justify-center rounded-full border-2 transition-colors ${
                  step >= s.id
                    ? "border-foreground bg-foreground text-background"
                    : "border-border text-muted-foreground"
                }`}
              >
                {step > s.id ? <Check className="size-4" /> : <s.icon className="size-4" />}
              </div>
              <span className={`mt-2 text-xs font-medium ${step >= s.id ? "text-foreground" : "text-muted-foreground"}`}>
                {s.label}
              </span>
            </div>
            {i < steps.length - 1 && (
              <div
                className={`mx-2 h-0.5 flex-1 rounded transition-colors ${
                  step > s.id ? "bg-foreground" : "bg-border"
                }`}
              />
            )}
          </div>
        ))}
      </div>

      <div className="mt-10 grid gap-8 lg:grid-cols-[1fr_320px]">
        {/* Form Steps */}
        <div>
          <AnimatePresence mode="wait">
            {/* Step 1: Customer Info */}
            {step === 1 && (
              <motion.form
                key="step1"
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                transition={{ duration: 0.3 }}
                onSubmit={customerForm.handleSubmit(handleCustomerSubmit)}
                className="flex flex-col gap-5"
              >
                <h2 className="text-lg font-bold text-foreground">Customer Information</h2>
                <InputField
                  label="Full Name"
                  placeholder="John Doe"
                  error={customerForm.formState.errors.name?.message}
                  {...customerForm.register("name")}
                />
                <InputField
                  label="Email"
                  type="email"
                  placeholder="john@example.com"
                  error={customerForm.formState.errors.email?.message}
                  {...customerForm.register("email")}
                />
                <InputField
                  label="Phone"
                  type="tel"
                  placeholder="0821234567"
                  error={customerForm.formState.errors.phone?.message}
                  {...customerForm.register("phone")}
                />
                <button
                  type="submit"
                  className="mt-2 w-full rounded-md bg-foreground py-3 text-sm font-semibold text-background transition-colors hover:bg-foreground/90"
                >
                  Continue to Delivery
                </button>
              </motion.form>
            )}

            {/* Step 2: Delivery */}
            {step === 2 && (
              <motion.div
                key="step2"
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                transition={{ duration: 0.3 }}
                className="flex flex-col gap-5"
              >
                <h2 className="text-lg font-bold text-foreground">Delivery Method</h2>

                <div className="flex flex-col gap-3">
                  <button
                    type="button"
                    onClick={() => setDeliveryMethod("delivery")}
                    className={`flex items-center gap-3 rounded-md border p-4 text-left transition-colors ${
                      deliveryMethod === "delivery" ? "border-foreground bg-secondary" : "border-input"
                    }`}
                  >
                    <Truck className="size-5 text-muted-foreground" />
                    <div className="flex-1">
                      <p className="text-sm font-semibold text-foreground">Standard Delivery</p>
                      <p className="text-xs text-muted-foreground">2-5 business days</p>
                    </div>
                    <p className="text-sm font-medium text-foreground">
                      {subtotal >= SHIPPING_FREE_THRESHOLD ? "Free" : formatPrice(SHIPPING_COST)}
                    </p>
                  </button>
                  <button
                    type="button"
                    onClick={() => setDeliveryMethod("pickup")}
                    className={`flex items-center gap-3 rounded-md border p-4 text-left transition-colors ${
                      deliveryMethod === "pickup" ? "border-foreground bg-secondary" : "border-input"
                    }`}
                  >
                    <MapPin className="size-5 text-muted-foreground" />
                    <div className="flex-1">
                      <p className="text-sm font-semibold text-foreground">Pickup</p>
                      <p className="text-xs text-muted-foreground">Ready in 24 hours</p>
                    </div>
                    <p className="text-sm font-medium text-foreground">Free</p>
                  </button>
                </div>

                {deliveryMethod === "delivery" ? (
                  <form onSubmit={addressForm.handleSubmit(() => setStep(3))} className="flex flex-col gap-4">
                    <h3 className="text-sm font-semibold text-foreground mt-2">Delivery Address</h3>
                    <InputField
                      label="Street Address"
                      placeholder="123 Main Street"
                      error={addressForm.formState.errors.street?.message}
                      {...addressForm.register("street")}
                    />
                    <div className="grid grid-cols-2 gap-4">
                      <InputField
                        label="City"
                        placeholder="Johannesburg"
                        error={addressForm.formState.errors.city?.message}
                        {...addressForm.register("city")}
                      />
                      <InputField
                        label="Province"
                        placeholder="Gauteng"
                        error={addressForm.formState.errors.province?.message}
                        {...addressForm.register("province")}
                      />
                    </div>
                    <InputField
                      label="Postal Code"
                      placeholder="2000"
                      error={addressForm.formState.errors.postalCode?.message}
                      {...addressForm.register("postalCode")}
                    />
                    <button
                      type="submit"
                      className="mt-2 w-full rounded-md bg-foreground py-3 text-sm font-semibold text-background transition-colors hover:bg-foreground/90"
                    >
                      Continue to Payment
                    </button>
                  </form>
                ) : (
                  <div className="flex flex-col gap-3">
                    <h3 className="text-sm font-semibold text-foreground mt-2">Select Pickup Point</h3>
                    {pickupPoints.map((point) => (
                      <button
                        key={point.id}
                        onClick={() => setSelectedPickup(point.id)}
                        className={`flex items-start gap-3 rounded-md border p-3 text-left transition-colors ${
                          selectedPickup === point.id ? "border-foreground bg-secondary" : "border-input"
                        }`}
                      >
                        <MapPin className="mt-0.5 size-4 text-muted-foreground shrink-0" />
                        <div>
                          <p className="text-sm font-medium text-foreground">{point.name}</p>
                          <p className="text-xs text-muted-foreground">{point.address}</p>
                        </div>
                      </button>
                    ))}
                    <button
                      onClick={() => setStep(3)}
                      className="mt-2 w-full rounded-md bg-foreground py-3 text-sm font-semibold text-background transition-colors hover:bg-foreground/90"
                    >
                      Continue to Payment
                    </button>
                  </div>
                )}
              </motion.div>
            )}

            {/* Step 3: Payment */}
            {step === 3 && (
              <motion.div
                key="step3"
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                transition={{ duration: 0.3 }}
                className="flex flex-col gap-5"
              >
                <h2 className="text-lg font-bold text-foreground">Payment Method</h2>
                <div className="flex flex-col gap-3">
                  {[
                    { id: "card", label: "Credit / Debit Card", desc: "Visa, Mastercard, Amex" },
                    { id: "eft", label: "EFT / Bank Transfer", desc: "Instant EFT via your bank" },
                    { id: "payfast", label: "PayFast", desc: "Pay securely with PayFast" },
                  ].map((method) => (
                    <button
                      key={method.id}
                      onClick={() => setPaymentMethod(method.id)}
                      className={`flex items-center gap-3 rounded-md border p-4 text-left transition-colors ${
                        paymentMethod === method.id ? "border-foreground bg-secondary" : "border-input"
                      }`}
                    >
                      <CreditCard className="size-5 text-muted-foreground" />
                      <div>
                        <p className="text-sm font-semibold text-foreground">{method.label}</p>
                        <p className="text-xs text-muted-foreground">{method.desc}</p>
                      </div>
                    </button>
                  ))}
                </div>

                {paymentMethod === "card" && (
                  <div className="mt-2 flex flex-col gap-4 rounded-lg border border-border p-4">
                    <InputField label="Card Number" placeholder="4242 4242 4242 4242" />
                    <div className="grid grid-cols-2 gap-4">
                      <InputField label="Expiry" placeholder="MM/YY" />
                      <InputField label="CVC" placeholder="123" />
                    </div>
                    <InputField label="Name on Card" placeholder="John Doe" />
                  </div>
                )}

                <button
                  onClick={handlePaymentSubmit}
                  className="mt-2 w-full rounded-md bg-foreground py-3 text-sm font-semibold text-background transition-colors hover:bg-foreground/90"
                >
                  Review Order
                </button>
              </motion.div>
            )}

            {/* Step 4: Review */}
            {step === 4 && (
              <motion.div
                key="step4"
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                transition={{ duration: 0.3 }}
                className="flex flex-col gap-6"
              >
                <h2 className="text-lg font-bold text-foreground">Review Your Order</h2>

                {/* Customer */}
                <div className="rounded-lg border border-border p-4">
                  <div className="flex items-center justify-between">
                    <h3 className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">Contact</h3>
                    <button onClick={() => setStep(1)} className="text-xs text-muted-foreground underline hover:text-foreground">Edit</button>
                  </div>
                  <div className="mt-2 text-sm text-foreground">
                    <p>{customerData?.name}</p>
                    <p className="text-muted-foreground">{customerData?.email}</p>
                    <p className="text-muted-foreground">{customerData?.phone}</p>
                  </div>
                </div>

                {/* Delivery */}
                <div className="rounded-lg border border-border p-4">
                  <div className="flex items-center justify-between">
                    <h3 className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">Delivery</h3>
                    <button onClick={() => setStep(2)} className="text-xs text-muted-foreground underline hover:text-foreground">Edit</button>
                  </div>
                  <div className="mt-2 text-sm text-foreground">
                    {deliveryMethod === "delivery" ? (
                      <>
                        <p>Standard Delivery</p>
                        {addressData && (
                          <p className="text-muted-foreground">
                            {addressData.street}, {addressData.city}, {addressData.province} {addressData.postalCode}
                          </p>
                        )}
                      </>
                    ) : (
                      <>
                        <p>Pickup</p>
                        <p className="text-muted-foreground">
                          {pickupPoints.find((p) => p.id === selectedPickup)?.name}
                        </p>
                      </>
                    )}
                  </div>
                </div>

                {/* Payment */}
                <div className="rounded-lg border border-border p-4">
                  <div className="flex items-center justify-between">
                    <h3 className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">Payment</h3>
                    <button onClick={() => setStep(3)} className="text-xs text-muted-foreground underline hover:text-foreground">Edit</button>
                  </div>
                  <p className="mt-2 text-sm text-foreground capitalize">{paymentMethod === "eft" ? "EFT / Bank Transfer" : paymentMethod === "payfast" ? "PayFast" : "Credit / Debit Card"}</p>
                </div>

                {/* Items */}
                <div className="rounded-lg border border-border p-4">
                  <h3 className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">Items</h3>
                  <div className="mt-3 flex flex-col gap-3">
                    {items.map((item) => (
                      <div key={`${item.productId}-${item.size}-${item.color}`} className="flex items-center gap-3">
                        <div className="relative size-12 overflow-hidden rounded-md bg-secondary shrink-0">
                          <Image src={item.image} alt={item.name} fill className="object-cover" sizes="48px" />
                        </div>
                        <div className="flex-1 min-w-0">
                          <p className="text-sm font-medium text-foreground truncate">{item.name}</p>
                          <p className="text-xs text-muted-foreground">{item.size} / {item.color} x {item.quantity}</p>
                        </div>
                        <p className="text-sm font-medium text-foreground">{formatPrice(item.price * item.quantity)}</p>
                      </div>
                    ))}
                  </div>
                </div>

                <button
                  onClick={handlePlaceOrder}
                  disabled={processing}
                  className="w-full rounded-md bg-foreground py-3.5 text-sm font-semibold text-background transition-colors hover:bg-foreground/90 disabled:opacity-50"
                >
                  {processing ? "Processing..." : `Place Order - ${formatPrice(total)}`}
                </button>
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        {/* Order Summary Sidebar */}
        <div className="hidden lg:block">
          <div className="sticky top-24 rounded-lg border border-border bg-card p-5">
            <h3 className="text-sm font-bold text-foreground">Order Summary</h3>
            <div className="mt-4 flex flex-col gap-3">
              {items.map((item) => (
                <div key={`${item.productId}-${item.size}-${item.color}`} className="flex items-center gap-3">
                  <div className="relative size-10 overflow-hidden rounded-md bg-secondary shrink-0">
                    <Image src={item.image} alt={item.name} fill className="object-cover" sizes="40px" />
                    <span className="absolute -top-1 -right-1 flex size-4 items-center justify-center rounded-full bg-foreground text-[9px] text-background font-semibold">
                      {item.quantity}
                    </span>
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="text-xs font-medium text-foreground truncate">{item.name}</p>
                    <p className="text-[11px] text-muted-foreground">{item.size} / {item.color}</p>
                  </div>
                  <p className="text-xs font-medium text-foreground">{formatPrice(item.price * item.quantity)}</p>
                </div>
              ))}
            </div>
            <div className="mt-5 flex flex-col gap-2 border-t border-border pt-4">
              <div className="flex justify-between text-xs">
                <span className="text-muted-foreground">Subtotal</span>
                <span className="text-foreground">{formatPrice(subtotal)}</span>
              </div>
              {discount > 0 && (
                <div className="flex justify-between text-xs">
                  <span className="text-accent">Discount</span>
                  <span className="text-accent">-{formatPrice(discount)}</span>
                </div>
              )}
              <div className="flex justify-between text-xs">
                <span className="text-muted-foreground">Shipping</span>
                <span className="text-foreground">{shippingCost === 0 ? "Free" : formatPrice(shippingCost)}</span>
              </div>
              <div className="mt-2 flex justify-between border-t border-border pt-3">
                <span className="text-sm font-bold text-foreground">Total</span>
                <span className="text-sm font-bold text-foreground">{formatPrice(total)}</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
