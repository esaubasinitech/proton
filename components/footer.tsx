import Link from "next/link"
import { Instagram, Twitter, Facebook } from "lucide-react"

const footerLinks = {
  shop: [
    { href: "/shop", label: "All Products" },
    { href: "/shop?category=Streetwear", label: "Streetwear" },
    { href: "/shop?category=Hoodies", label: "Hoodies" },
    { href: "/shop?category=Tees", label: "Tees" },
    { href: "/shop?category=Caps", label: "Caps" },
    { href: "/shop?category=Accessories", label: "Accessories" },
  ],
  help: [
    { href: "/policies/shipping", label: "Shipping Info" },
    { href: "/policies/returns", label: "Returns & Exchanges" },
    { href: "/policies/privacy", label: "Privacy Policy" },
    { href: "/account", label: "My Account" },
  ],
  company: [
    { href: "#", label: "About Us" },
    { href: "#", label: "Contact" },
    { href: "#", label: "Careers" },
  ],
}

export function Footer() {
  return (
    <footer className="border-t border-border bg-card">
      <div className="mx-auto max-w-7xl px-4 py-12 lg:px-6 lg:py-16">
        <div className="grid grid-cols-2 gap-8 md:grid-cols-4">
          <div className="col-span-2 md:col-span-1">
            <Link href="/" className="text-xl font-bold tracking-[0.2em] uppercase text-foreground">
              Pronto
            </Link>
            <p className="mt-4 text-sm leading-relaxed text-muted-foreground">
              South African streetwear for the culture. Premium quality, bold design, delivered fast.
            </p>
            <div className="mt-6 flex gap-4">
              <a href="#" className="text-muted-foreground hover:text-foreground transition-colors" aria-label="Instagram">
                <Instagram className="size-5" />
              </a>
              <a href="#" className="text-muted-foreground hover:text-foreground transition-colors" aria-label="Twitter">
                <Twitter className="size-5" />
              </a>
              <a href="#" className="text-muted-foreground hover:text-foreground transition-colors" aria-label="Facebook">
                <Facebook className="size-5" />
              </a>
            </div>
          </div>

          <div>
            <h3 className="text-xs font-semibold uppercase tracking-wider text-foreground">Shop</h3>
            <ul className="mt-4 flex flex-col gap-3">
              {footerLinks.shop.map((link) => (
                <li key={link.href + link.label}>
                  <Link href={link.href} className="text-sm text-muted-foreground hover:text-foreground transition-colors">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="text-xs font-semibold uppercase tracking-wider text-foreground">Help</h3>
            <ul className="mt-4 flex flex-col gap-3">
              {footerLinks.help.map((link) => (
                <li key={link.href + link.label}>
                  <Link href={link.href} className="text-sm text-muted-foreground hover:text-foreground transition-colors">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="text-xs font-semibold uppercase tracking-wider text-foreground">Company</h3>
            <ul className="mt-4 flex flex-col gap-3">
              {footerLinks.company.map((link) => (
                <li key={link.href + link.label}>
                  <Link href={link.href} className="text-sm text-muted-foreground hover:text-foreground transition-colors">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="mt-12 border-t border-border pt-8 flex flex-col items-center gap-4 md:flex-row md:justify-between">
          <p className="text-xs text-muted-foreground">
            {'2026 Pronto. All rights reserved.'}
          </p>
          <div className="flex gap-6">
            <Link href="/policies/privacy" className="text-xs text-muted-foreground hover:text-foreground transition-colors">
              Privacy
            </Link>
            <Link href="/policies/returns" className="text-xs text-muted-foreground hover:text-foreground transition-colors">
              Returns
            </Link>
            <Link href="/policies/shipping" className="text-xs text-muted-foreground hover:text-foreground transition-colors">
              Shipping
            </Link>
          </div>
        </div>
      </div>
    </footer>
  )
}
