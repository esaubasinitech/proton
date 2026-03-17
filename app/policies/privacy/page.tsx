import Link from "next/link"
import { ArrowLeft } from "lucide-react"
import type { Metadata } from "next"

export const metadata: Metadata = {
  title: "Privacy Policy | Pronto",
  description: "Privacy policy for Pronto. Learn how we collect, use, and protect your personal information.",
}

const sections = [
  {
    title: "1. Information We Collect",
    content: `When you visit our website or make a purchase, we collect the following types of information:

**Personal Information:** Name, email address, phone number, and delivery address when you place an order or create an account.

**Payment Information:** We do not store your full card details. Payment is processed securely through our payment partners.

**Usage Data:** Information about how you interact with our website, including pages visited, products viewed, and time spent on our site. This helps us improve your shopping experience.

**Device Information:** Browser type, operating system, and device identifiers for security and analytics purposes.`,
  },
  {
    title: "2. How We Use Your Information",
    content: `We use your personal information for the following purposes:

- To process and fulfil your orders
- To communicate order updates and shipping notifications
- To provide customer support and respond to inquiries
- To send promotional emails and newsletters (only with your consent)
- To improve our website, products, and services
- To prevent fraud and ensure the security of our platform
- To comply with legal obligations under South African law`,
  },
  {
    title: "3. Information Sharing",
    content: `We do not sell your personal information to third parties. We may share your information with:

- **Courier Partners:** To deliver your orders (name, address, phone number)
- **Payment Processors:** To process transactions securely
- **Analytics Providers:** Anonymised usage data to improve our services
- **Legal Authorities:** When required by South African law or to protect our rights`,
  },
  {
    title: "4. Data Protection (POPIA Compliance)",
    content: `In accordance with the Protection of Personal Information Act (POPIA), we are committed to:

- Processing your personal information lawfully and in a reasonable manner
- Collecting information only for a specific, explicitly defined, and lawful purpose
- Not retaining your information longer than necessary
- Ensuring your information is kept secure and confidential
- Allowing you to access, correct, or request deletion of your personal information

You have the right to object to the processing of your personal information and to lodge a complaint with the Information Regulator.`,
  },
  {
    title: "5. Cookies",
    content: `Our website uses cookies to enhance your browsing experience. These include:

- **Essential Cookies:** Required for the website to function (e.g., your shopping cart)
- **Analytics Cookies:** Help us understand how visitors use our site
- **Marketing Cookies:** Used to deliver relevant advertisements

You can manage your cookie preferences through your browser settings.`,
  },
  {
    title: "6. Data Security",
    content: `We implement appropriate technical and organisational measures to protect your personal information against unauthorised access, alteration, disclosure, or destruction. This includes encryption of data in transit and at rest, regular security assessments, and access controls.`,
  },
  {
    title: "7. Your Rights",
    content: `Under POPIA, you have the right to:

- Request access to your personal information
- Request correction of inaccurate information
- Request deletion of your information
- Object to the processing of your information
- Withdraw your consent for marketing communications

To exercise any of these rights, please contact us at privacy@pronto.co.za.`,
  },
  {
    title: "8. Changes to This Policy",
    content: `We may update this Privacy Policy from time to time. Any changes will be posted on this page with an updated effective date. We encourage you to review this policy periodically.`,
  },
  {
    title: "9. Contact Us",
    content: `If you have questions about this Privacy Policy or how we handle your data, please reach out:

- **Email:** privacy@pronto.co.za
- **Phone:** +27 12 345 6789
- **Address:** 123 Braamfontein Road, Johannesburg, 2001`,
  },
]

export default function PrivacyPage() {
  return (
    <div className="mx-auto max-w-3xl px-4 py-8 lg:px-6 lg:py-12">
      <Link
        href="/"
        className="inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground transition-colors mb-8"
      >
        <ArrowLeft className="size-4" />
        Back to Home
      </Link>

      <h1 className="text-3xl font-bold tracking-tight text-foreground">Privacy Policy</h1>
      <p className="mt-3 text-muted-foreground leading-relaxed">
        Last updated: February 2026. This policy explains how Pronto collects, uses, and protects your personal information.
      </p>

      <div className="mt-10 flex flex-col gap-8">
        {sections.map((section) => (
          <section key={section.title}>
            <h2 className="text-lg font-semibold text-foreground mb-3">{section.title}</h2>
            <div className="text-sm text-muted-foreground leading-relaxed whitespace-pre-line">
              {section.content.split("**").map((part, i) =>
                i % 2 === 1 ? (
                  <strong key={i} className="text-foreground font-medium">
                    {part}
                  </strong>
                ) : (
                  <span key={i}>{part}</span>
                )
              )}
            </div>
          </section>
        ))}
      </div>
    </div>
  )
}
