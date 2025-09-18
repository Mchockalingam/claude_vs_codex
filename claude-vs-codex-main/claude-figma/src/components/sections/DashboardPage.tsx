import React from 'react'
import { Shell } from '@/components/layout/Shell'
import { Button } from '@/components/ui/Button'
import { Card, CardContent, CardHeader } from '@/components/ui/Card'
import { Badge } from '@/components/ui/Badge'
import { Avatar } from '@/components/ui/Avatar'
import { Input } from '@/components/ui/Input'
import { Tabs } from '@/components/ui/Tabs'

type Kpi = {
  key: string
  label: string
  value: string
  delta?: {
    trend: 'up' | 'down'
    value: string
  }
}

const kpis: Kpi[] = [
  { key: 'revenue', label: 'MRR', value: '$128,420', delta: { trend: 'up', value: '+6.2%' } },
  { key: 'customers', label: 'Customers', value: '4,812', delta: { trend: 'up', value: '+2.1%' } },
  { key: 'churn', label: 'Churn', value: '2.3%', delta: { trend: 'down', value: '-0.3%' } },
  { key: 'arpu', label: 'ARPU', value: '$26.67', delta: { trend: 'up', value: '+0.9%' } },
]

export function DashboardPage() {
  const [tab, setTab] = React.useState('overview')

  return (
    <Shell
      sidebar={<Sidebar />}
      header={<Header />}
    >
      <div className="container-responsive py-6 space-y-6">
        <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-3">
          <h1 className="text-xl md:text-2xl font-semibold tracking-tight">Dashboard</h1>
          <div className="flex items-center gap-2">
            <Button variant="secondary">Export</Button>
            <Button>New report</Button>
          </div>
        </div>

        <Tabs
          items={[
            { key: 'overview', label: 'Overview' },
            { key: 'revenue', label: 'Revenue' },
            { key: 'customers', label: 'Customers' },
          ]}
          value={tab}
          onChange={setTab}
        />

        <section className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {kpis.map((kpi) => (
            <Card key={kpi.key}>
              <CardContent className="p-4">
                <div className="kpi-label">{kpi.label}</div>
                <div className="kpi-value mt-1">{kpi.value}</div>
                {kpi.delta && (
                  <div className="mt-2 text-xs">
                    <Badge variant={kpi.delta.trend === 'up' ? 'success' : 'danger'}>{kpi.delta.value}</Badge>
                    <span className="text-neutral-500 ml-2">vs last month</span>
                  </div>
                )}
              </CardContent>
            </Card>
          ))}
        </section>

        <section className="grid grid-cols-1 lg:grid-cols-3 gap-4">
          <Card className="lg:col-span-2">
            <CardHeader>
              <div className="flex items-center justify-between">
                <div className="section-title">Revenue</div>
                <div className="flex items-center gap-2">
                  <Button variant="ghost" className="h-8 px-2">7d</Button>
                  <Button variant="ghost" className="h-8 px-2">30d</Button>
                  <Button variant="ghost" className="h-8 px-2">90d</Button>
                </div>
              </div>
            </CardHeader>
            <CardContent>
              <div className="h-[280px] grid place-items-center text-neutral-400 text-sm">Chart placeholder</div>
            </CardContent>
          </Card>
          <Card>
            <CardHeader>
              <div className="section-title">Top plans</div>
            </CardHeader>
            <CardContent>
              <ul className="space-y-3">
                {[
                  { name: 'Pro', value: '$82,900' },
                  { name: 'Team', value: '$33,120' },
                  { name: 'Starter', value: '$12,400' },
                ].map((item) => (
                  <li key={item.name} className="flex items-center justify-between">
                    <span className="text-sm text-neutral-700">{item.name}</span>
                    <span className="font-medium">{item.value}</span>
                  </li>
                ))}
              </ul>
            </CardContent>
          </Card>
        </section>

        <section className="grid grid-cols-1 lg:grid-cols-3 gap-4">
          <Card className="lg:col-span-2">
            <CardHeader>
              <div className="flex items-center justify-between">
                <div className="section-title">Customers</div>
                <div className="w-48 hidden md:block">
                  <Input placeholder="Search" />
                </div>
              </div>
            </CardHeader>
            <CardContent>
              <div className="overflow-x-auto">
                <table className="min-w-full text-sm">
                  <thead className="text-left text-neutral-500">
                    <tr>
                      <th className="py-2">Customer</th>
                      <th className="py-2">Plan</th>
                      <th className="py-2">MRR</th>
                      <th className="py-2">Status</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-neutral-200">
                    {[
                      { name: 'Acme Inc', plan: 'Pro', mrr: '$1,240', status: 'Active' },
                      { name: 'Globex', plan: 'Team', mrr: '$920', status: 'Trial' },
                      { name: 'Umbrella', plan: 'Pro', mrr: '$2,310', status: 'Active' },
                      { name: 'Initech', plan: 'Starter', mrr: '$240', status: 'Canceled' },
                    ].map((row) => (
                      <tr key={row.name}>
                        <td className="py-2">
                          <div className="flex items-center gap-2">
                            <Avatar name={row.name} />
                            <span className="font-medium">{row.name}</span>
                          </div>
                        </td>
                        <td className="py-2">{row.plan}</td>
                        <td className="py-2">{row.mrr}</td>
                        <td className="py-2">
                          <Badge
                            variant={row.status === 'Active' ? 'success' : row.status === 'Trial' ? 'warning' : 'danger'}
                          >
                            {row.status}
                          </Badge>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </CardContent>
          </Card>
          <Card>
            <CardHeader>
              <div className="section-title">Activity</div>
            </CardHeader>
            <CardContent>
              <ul className="space-y-4">
                {[
                  { user: 'Jane Cooper', action: 'Upgraded to Pro', time: '2h' },
                  { user: 'Wade Warren', action: 'Invited 3 teammates', time: '5h' },
                  { user: 'Leslie Alexander', action: 'Canceled subscription', time: '1d' },
                ].map((item) => (
                  <li key={item.user} className="flex items-start gap-3">
                    <Avatar name={item.user} />
                    <div>
                      <div className="text-sm">
                        <span className="font-medium">{item.user}</span>{' '}
                        <span className="text-neutral-600">{item.action}</span>
                      </div>
                      <div className="text-xs text-neutral-500 mt-0.5">{item.time} ago</div>
                    </div>
                  </li>
                ))}
              </ul>
            </CardContent>
          </Card>
        </section>
      </div>
    </Shell>
  )
}

function Header() {
  return (
    <div className="container-responsive h-14 flex items-center justify-between">
      <div className="flex items-center gap-3">
        <div className="h-6 w-6 rounded-md bg-neutral-900" />
        <span className="font-semibold">Alliatus</span>
      </div>
      <div className="flex items-center gap-3">
        <Input placeholder="Search" className="hidden md:block w-72" />
        <Button variant="ghost" className="h-9">Help</Button>
        <Avatar name="Alex Johnson" />
      </div>
    </div>
  )
}

function Sidebar() {
  const items: { label: string; active?: boolean }[] = [
    { label: 'Dashboard', active: true },
    { label: 'Revenue' },
    { label: 'Customers' },
    { label: 'Reports' },
    { label: 'Settings' },
  ]
  return (
    <div className="p-4">
      <nav className="space-y-1">
        {items.map((item) => (
          <a
            key={item.label}
            className={`block rounded-md px-3 py-2 text-sm font-medium ${
              item.active ? 'bg-neutral-100 text-neutral-900' : 'text-neutral-700 hover:bg-neutral-50'
            }`}
            href="#"
          >
            {item.label}
          </a>
        ))}
      </nav>
    </div>
  )
}



