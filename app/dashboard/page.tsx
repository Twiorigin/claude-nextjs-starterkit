import {
  TrendingUp,
  Users,
  ShoppingCart,
  DollarSign,
  BarChart3,
  Settings,
  Home,
  FileText,
} from 'lucide-react'
import { Badge } from '@/components/ui/badge'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Separator } from '@/components/ui/separator'
import { Button } from '@/components/ui/button'
import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'Dashboard',
}

const STATS = [
  { label: 'Total Revenue', value: '$45,231', change: '+20.1%', icon: DollarSign, trend: 'up' },
  { label: 'Active Users', value: '+2,350', change: '+15.3%', icon: Users, trend: 'up' },
  { label: 'New Orders', value: '+12,234', change: '+8.2%', icon: ShoppingCart, trend: 'up' },
  { label: 'Growth Rate', value: '+573', change: '+4.6%', icon: TrendingUp, trend: 'up' },
]

const RECENT_ACTIVITY = [
  { user: 'Alice Johnson', action: 'Created new project', time: '2 min ago', status: 'success' },
  { user: 'Bob Smith', action: 'Updated user profile', time: '5 min ago', status: 'info' },
  { user: 'Carol White', action: 'Deployed to production', time: '12 min ago', status: 'warning' },
  { user: 'David Lee', action: 'Fixed critical bug', time: '1 hr ago', status: 'success' },
  { user: 'Eve Chen', action: 'Added team member', time: '3 hr ago', status: 'info' },
]

const STATUS_COLORS: Record<string, string> = {
  success: 'default',
  info: 'secondary',
  warning: 'outline',
}

const SIDEBAR_LINKS = [
  { icon: Home, label: 'Overview', active: true },
  { icon: BarChart3, label: 'Analytics', active: false },
  { icon: Users, label: 'Team', active: false },
  { icon: FileText, label: 'Reports', active: false },
  { icon: Settings, label: 'Settings', active: false },
]

export default function DashboardPage() {
  return (
    <div className="flex h-full">
      {/* Sidebar (Desktop Only) */}
      <aside className="hidden w-56 shrink-0 border-r border-border md:flex flex-col py-6 px-3">
        <p className="px-3 text-xs font-semibold uppercase tracking-wider text-muted-foreground mb-2">
          Navigation
        </p>
        <nav className="flex flex-col gap-1">
          {SIDEBAR_LINKS.map(({ icon: Icon, label, active }) => (
            <Button
              key={label}
              variant={active ? 'secondary' : 'ghost'}
              className="justify-start gap-3 font-normal"
            >
              <Icon className="h-4 w-4" />
              {label}
            </Button>
          ))}
        </nav>
        <Separator className="my-4" />
        <div className="px-3 mt-auto">
          <p className="text-xs text-muted-foreground">Logged in as</p>
          <p className="text-sm font-medium mt-0.5">admin@example.com</p>
        </div>
      </aside>

      {/* Main Content */}
      <div className="flex-1 overflow-auto">
        <div className="p-6 max-w-5xl mx-auto space-y-8">
          {/* Page Header */}
          <div>
            <h1 className="text-2xl font-bold tracking-tight">Dashboard</h1>
            <p className="text-muted-foreground">
              Welcome back! Here's an overview of your project.
            </p>
          </div>

          {/* Stats Grid */}
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {STATS.map((stat) => {
              const Icon = stat.icon
              return (
                <Card key={stat.label}>
                  <CardHeader className="flex flex-row items-center justify-between pb-2">
                    <CardTitle className="text-sm font-medium text-muted-foreground">
                      {stat.label}
                    </CardTitle>
                    <Icon className="h-4 w-4 text-muted-foreground" />
                  </CardHeader>
                  <CardContent>
                    <div className="text-2xl font-bold">{stat.value}</div>
                    <p className="text-xs text-green-600 dark:text-green-400 mt-1 flex items-center gap-1">
                      <TrendingUp className="h-3 w-3" />
                      {stat.change} from last month
                    </p>
                  </CardContent>
                </Card>
              )
            })}
          </div>

          {/* Recent Activity */}
          <Card>
            <CardHeader>
              <CardTitle>Recent Activity</CardTitle>
              <CardDescription>
                Latest actions from your team members.
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {RECENT_ACTIVITY.map((item, index) => (
                  <div key={index}>
                    {index > 0 && <Separator className="mb-4" />}
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-3">
                        <div className="flex h-8 w-8 items-center justify-center rounded-full bg-brand-500/10 text-xs font-medium text-brand-500">
                          {item.user.charAt(0)}
                        </div>
                        <div>
                          <p className="text-sm font-medium">{item.user}</p>
                          <p className="text-xs text-muted-foreground">
                            {item.action}
                          </p>
                        </div>
                      </div>
                      <div className="flex items-center gap-2">
                        <Badge variant={STATUS_COLORS[item.status] as any} className="text-xs">
                          {item.status}
                        </Badge>
                        <span className="text-xs text-muted-foreground hidden sm:block">
                          {item.time}
                        </span>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  )
}
