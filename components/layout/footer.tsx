<<<<<<< HEAD
import Link from 'next/link'
import { Zap } from 'lucide-react'
import { Separator } from '@/components/ui/separator'

const FOOTER_LINKS = {
  Product: [{ label: 'Features', href: '#features' }, { label: 'Dashboard', href: '/dashboard' }],
  Resources: [{ label: 'Docs', href: '#' }, { label: 'GitHub', href: '#' }],
  Company: [{ label: 'About', href: '#' }, { label: 'Blog', href: '#' }],
}
=======
import Link from 'next/link';
import { SITE_CONFIG, FOOTER_LINKS } from '@/lib/constants';
>>>>>>> ba2d01b (Modify Startkit Web page)

export function Footer() {
  return (
    <footer className="border-t border-border bg-background">
<<<<<<< HEAD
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
=======
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-8 md:grid-cols-4">
          {/* 브랜드 영역 */}
          <div className="md:col-span-1">
            <h3 className="text-lg font-semibold text-foreground">{SITE_CONFIG.name}</h3>
            <p className="mt-2 text-sm text-muted-foreground">{SITE_CONFIG.description}</p>
          </div>

          {/* 제품 링크 */}
          <div>
            <h4 className="text-sm font-semibold text-foreground">제품</h4>
            <ul className="mt-4 space-y-2">
              {FOOTER_LINKS.제품.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-sm text-muted-foreground hover:text-foreground transition-colors"
                  >
                    {link.title}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* 회사 링크 */}
          <div>
            <h4 className="text-sm font-semibold text-foreground">회사</h4>
            <ul className="mt-4 space-y-2">
              {FOOTER_LINKS.회사.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-sm text-muted-foreground hover:text-foreground transition-colors"
                  >
                    {link.title}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* 법률 링크 */}
          <div>
            <h4 className="text-sm font-semibold text-foreground">법률</h4>
            <ul className="mt-4 space-y-2">
              {FOOTER_LINKS.법률.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-sm text-muted-foreground hover:text-foreground transition-colors"
                  >
                    {link.title}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* 하단 영역 */}
        <div className="mt-8 border-t border-border pt-8">
          <div className="flex flex-col items-center justify-between gap-4 sm:flex-row">
            <p className="text-xs text-muted-foreground">
              © {new Date().getFullYear()} {SITE_CONFIG.name}. All rights reserved.
            </p>
            <div className="flex gap-6">
              {FOOTER_LINKS.소셜.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-xs text-muted-foreground hover:text-foreground transition-colors"
                >
                  {link.title}
                </Link>
              ))}
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
>>>>>>> ba2d01b (Modify Startkit Web page)
}
