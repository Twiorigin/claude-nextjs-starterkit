import Link from 'next/link'
import { Zap } from 'lucide-react'
import { Separator } from '@/components/ui/separator'

const FOOTER_LINKS = {
  Product: [{ label: 'Features', href: '#features' }, { label: 'Dashboard', href: '/dashboard' }],
  Resources: [{ label: 'Docs', href: '#' }, { label: 'GitHub', href: '#' }],
  Company: [{ label: 'About', href: '#' }, { label: 'Blog', href: '#' }],
}

export function Footer() {
  return (
    <footer className="border-t border-border bg-background">
      <div className="container mx-auto max-w-6xl px-4 py-12">
        <div className="grid grid-cols-2 gap-8 md:grid-cols-4">
          {/* Brand */}
          <div className="col-span-2 md:col-span-1">
            <Link href="/" className="flex items-center gap-2 font-bold text-lg">
              <Zap className="h-5 w-5 text-brand-500" />
              StarterKit
            </Link>
            <p className="mt-2 text-sm text-muted-foreground">
              A modern Next.js starter kit for building great products.
            </p>
          </div>
          {/* Link Groups */}
          {Object.entries(FOOTER_LINKS).map(([group, links]) => (
            <div key={group}>
              <h3 className="text-sm font-semibold">{group}</h3>
              <ul className="mt-3 space-y-2">
                {links.map((link) => (
                  <li key={link.label}>
                    <Link
                      href={link.href}
                      className="text-sm text-muted-foreground hover:text-foreground transition-colors"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
        <Separator className="my-8" />
        <p className="text-center text-sm text-muted-foreground">
          © {new Date().getFullYear()} StarterKit. Built with Next.js & Tailwind CSS.
        </p>
      </div>
    </footer>
  )
}
