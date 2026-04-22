import Link from 'next/link'
import { ArrowRight, Zap, Shield, Palette, LayoutDashboard } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'

const FEATURES = [
  {
    icon: Zap,
    title: 'Lightning Fast',
    description:
      'Built on Next.js v16 with Turbopack for blazing-fast development and production builds.',
    badge: 'Performance',
  },
  {
    icon: Palette,
    title: 'Beautiful UI',
    description:
      'Tailwind CSS v4 with @theme directives and shadcn/ui components for a polished design system.',
    badge: 'Design',
  },
  {
    icon: Shield,
    title: 'Type Safe',
    description:
      'Full TypeScript support with strict mode enabled throughout the entire codebase.',
    badge: 'Developer DX',
  },
  {
    icon: LayoutDashboard,
    title: 'Ready to Ship',
    description:
      'Dashboard layout, dark mode, responsive header/footer — everything you need to start building.',
    badge: 'Productivity',
  },
]

export default function HomePage() {
  return (
    <div className="flex flex-col">
      {/* Hero Section */}
      <section className="relative flex flex-col items-center justify-center px-4 py-24 text-center md:py-36">
        <div
          className="pointer-events-none absolute inset-0 -z-10 overflow-hidden"
          aria-hidden="true"
        >
          <div className="absolute left-1/2 top-0 -translate-x-1/2 h-[600px] w-[600px] rounded-full bg-brand-500/10 blur-3xl" />
        </div>

        <Badge variant="secondary" className="mb-6">
          Next.js v16 + TailwindCSS v4
        </Badge>

        <h1 className="max-w-3xl text-4xl font-bold tracking-tight text-foreground sm:text-6xl">
          Build faster with the{' '}
          <span className="text-brand-500">modern stack</span>
        </h1>

        <p className="mt-6 max-w-xl text-lg text-muted-foreground">
          A production-ready starter kit with Next.js App Router, TypeScript,
          TailwindCSS v4, and shadcn/ui. Start shipping in minutes.
        </p>

        <div className="mt-10 flex flex-wrap items-center justify-center gap-4">
          <Button size="lg" asChild>
            <Link href="/dashboard">
              View Dashboard
              <ArrowRight className="ml-2 h-4 w-4" />
            </Link>
          </Button>
          <Button variant="outline" size="lg" asChild>
            <Link href="#features">Explore Features</Link>
          </Button>
        </div>

        {/* Tech Stack Badges */}
        <div className="mt-12 flex flex-wrap justify-center gap-2">
          {['Next.js 16', 'TypeScript', 'Tailwind v4', 'shadcn/ui', 'lucide-react'].map((tech) => (
            <Badge key={tech} variant="outline" className="text-xs">
              {tech}
            </Badge>
          ))}
        </div>
      </section>

      {/* Features Section */}
      <section id="features" className="px-4 py-20 bg-muted/30">
        <div className="container mx-auto max-w-6xl">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold tracking-tight sm:text-4xl">
              Everything you need
            </h2>
            <p className="mt-4 text-muted-foreground">
              Built on modern tools, designed for developer happiness.
            </p>
          </div>

          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {FEATURES.map((feature) => {
              const Icon = feature.icon
              return (
                <Card key={feature.title} className="relative overflow-hidden">
                  <CardHeader>
                    <div className="mb-2 flex h-10 w-10 items-center justify-center rounded-lg bg-brand-500/10">
                      <Icon className="h-5 w-5 text-brand-500" />
                    </div>
                    <Badge variant="secondary" className="w-fit text-xs">
                      {feature.badge}
                    </Badge>
                    <CardTitle className="mt-2 text-base">{feature.title}</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <CardDescription>{feature.description}</CardDescription>
                  </CardContent>
                </Card>
              )
            })}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="px-4 py-24 text-center">
        <div className="container mx-auto max-w-2xl">
          <h2 className="text-3xl font-bold tracking-tight sm:text-4xl">
            Ready to get started?
          </h2>
          <p className="mt-4 text-lg text-muted-foreground">
            Clone the repo, install dependencies, and start building your next
            great product today.
          </p>
          <div className="mt-8 flex flex-wrap justify-center gap-4">
            <Button size="lg" asChild>
              <Link href="/dashboard">
                Go to Dashboard
                <ArrowRight className="ml-2 h-4 w-4" />
              </Link>
            </Button>
            <Button variant="outline" size="lg">
              View on GitHub
            </Button>
          </div>
        </div>
      </section>
    </div>
  )
}
