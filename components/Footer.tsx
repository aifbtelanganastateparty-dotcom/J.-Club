import Link from 'next/link'

const footerLinks = [
  { label: 'About', href: '/#about' },
  { label: 'Products', href: '/products' },
  { label: 'Cart', href: '/cart' },
]

export default function Footer() {
  return (
    <footer className="border-t border-charcoal-100 bg-charcoal-50">
      <div className="container-custom py-10 flex flex-col md:flex-row items-center justify-between gap-6">
        <div>
          <div className="text-2xl font-serif font-bold tracking-widest mb-2">J. Club</div>
          <p className="text-charcoal-600 text-sm">
            Premium garments, crafted with intention and detail.
          </p>
        </div>

        <div className="flex items-center gap-6 text-sm uppercase tracking-[0.2em] text-charcoal-700">
          {footerLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="hover:text-charcoal-900 transition-colors"
            >
              {link.label}
            </Link>
          ))}
        </div>
      </div>
    </footer>
  )
}

