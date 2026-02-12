import {
  ArrowRight,
  Clock3,
  LayoutDashboard,
  ShieldCheck,
  Smartphone,
} from 'lucide-react'
import { CustomerMenu } from '@/components/menu/CustomerMenu'
import DashboardView from '@/components/dashboard/DashboardView'

const heroMetrics = [
  { label: 'Restaurants live', value: '124' },
  { label: 'Avg. ticket uplift', value: '+18%' },
  { label: 'Orders routed / day', value: '4.3k' },
]

const menuHighlights = [
  {
    title: 'Mobile-first ordering',
    description: 'Optimized flow for thumb reach, instant tap targets, and offline-safe QR handoff.',
    icon: Smartphone,
  },
  {
    title: 'Sticky categories',
    description: 'Auto-scroll tabs mirror the printed menu for zero learning curve.',
    icon: Clock3,
  },
  {
    title: 'Pickup-ready cart',
    description: 'Live cart summary with frictionless checkout and order confirmations.',
    icon: ShieldCheck,
  },
]

const dashboardHighlights = [
  {
    title: 'Real-time order board',
    description: 'Kitchen sees pending, preparing, and served at a glance with table context.',
    icon: LayoutDashboard,
  },
  {
    title: 'Menu controls',
    description: 'Update pricing, availability, and dayparts without interrupting service.',
    icon: ShieldCheck,
  },
  {
    title: 'Accounting-ready data',
    description: 'Exports revenue, taxes, and tips directly into your back office stack.',
    icon: Clock3,
  },
]

function App() {
  const scrollToSection = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth', block: 'start' })
  }

  return (
    <div className="min-h-screen bg-gradient-to-b from-slate-50 via-white to-slate-100 text-slate-900">
      <div className="mx-auto flex w-full max-w-6xl flex-col gap-16 px-4 py-10 sm:px-6 lg:px-8">
        <nav className="flex flex-wrap items-center justify-between gap-4 rounded-full border border-white/70 bg-white/80 px-6 py-3 text-sm shadow-xl shadow-slate-900/5 backdrop-blur">
          <div className="flex items-center gap-3">
            <div className="grid h-10 w-10 place-items-center rounded-2xl bg-gradient-to-tr from-amber-400 to-rose-400 text-base font-semibold text-white">
              SF
            </div>
            <div>
              <p className="text-base font-semibold">ServeFlow</p>
              <p className="text-xs text-slate-500">QR menus & POS layer</p>
            </div>
          </div>
          <div className="hidden gap-3 md:flex">
            <button
              type="button"
              onClick={() => scrollToSection('customer')}
              className="rounded-full px-4 py-2 text-sm font-medium text-slate-600 hover:text-slate-900"
            >
              Customer menu
            </button>
            <button
              type="button"
              onClick={() => scrollToSection('dashboard')}
              className="rounded-full px-4 py-2 text-sm font-medium text-slate-600 hover:text-slate-900"
            >
              Operations desk
            </button>
          </div>
          <button
            type="button"
            onClick={() => scrollToSection('demo')}
            className="inline-flex items-center gap-2 rounded-full bg-slate-900 px-4 py-2 text-white shadow-sm"
          >
            Request access
            <ArrowRight className="h-4 w-4" />
          </button>
        </nav>

        <header className="grid gap-10 rounded-[40px] border border-white/60 bg-white/80 p-8 shadow-2xl shadow-slate-900/5 backdrop-blur lg:grid-cols-[1.1fr_0.9fr]">
          <div className="space-y-6">
            <p className="inline-flex items-center gap-2 rounded-full bg-slate-100 px-4 py-2 text-xs font-semibold uppercase tracking-wide text-slate-600">
              Built for hospitality speed
            </p>
            <div>
              <h1 className="text-3xl font-semibold leading-tight text-slate-900 sm:text-4xl">
                Digital menus that feel native to your dining room, backed by a POS-grade control hub.
              </h1>
              <p className="mt-4 text-lg text-slate-600">
                ServeFlow gives guests a clean, mobile-first QR menu while cashiers get a live dashboard to route, track, and account for every ticket in real time.
              </p>
            </div>
            <div className="flex flex-wrap gap-3">
              <button
                type="button"
                onClick={() => scrollToSection('customer')}
                className="inline-flex items-center gap-2 rounded-full bg-emerald-600 px-5 py-3 text-sm font-semibold text-white shadow-lg shadow-emerald-600/30"
              >
                Preview customer flow
                <ArrowRight className="h-4 w-4" />
              </button>
              <button
                type="button"
                onClick={() => scrollToSection('dashboard')}
                className="rounded-full border border-slate-200 px-5 py-3 text-sm font-semibold text-slate-700"
              >
                View control center
              </button>
            </div>
          </div>
          <div className="grid gap-4 sm:grid-cols-3">
            {heroMetrics.map((metric) => (
              <div
                key={metric.label}
                className="rounded-3xl border border-slate-100 bg-white/90 px-4 py-5 text-center shadow-inner"
              >
                <p className="text-xs uppercase tracking-wide text-slate-500">{metric.label}</p>
                <p className="mt-2 text-2xl font-semibold text-slate-900">{metric.value}</p>
              </div>
            ))}
          </div>
        </header>

        <section id="customer" className="grid items-center gap-10 rounded-[40px] border border-white/70 bg-white/90 p-8 shadow-2xl shadow-slate-900/5 lg:grid-cols-2">
          <div className="space-y-6">
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-slate-500">Guest experience</p>
            <h2 className="text-3xl font-semibold text-slate-900">Mobile QR menus that highlight the food, not the interface.</h2>
            <p className="text-base text-slate-600">
              Designed for fast table turns and crystal-clear readability. Sticky tabs keep categories in reach, while the floating cart captures add-ons and seat requests without slowing staff.
            </p>
            <div className="space-y-4">
              {menuHighlights.map(({ icon: Icon, title, description }) => (
                <div key={title} className="flex gap-4 rounded-3xl border border-slate-100 p-4">
                  <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-slate-900/5 text-slate-900">
                    <Icon className="h-5 w-5" />
                  </div>
                  <div>
                    <p className="font-semibold text-slate-900">{title}</p>
                    <p className="text-sm text-slate-600">{description}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
          <div className="flex items-center justify-center">
            <CustomerMenu />
          </div>
        </section>

        <section id="dashboard" className="grid items-center gap-10 rounded-[40px] border border-white/60 bg-white/95 p-8 shadow-2xl shadow-slate-900/5 lg:grid-cols-2">
          <div className="order-2 lg:order-1">
            <DashboardView restaurantId="mock-id" />
          </div>
          <div className="order-1 space-y-6 lg:order-2">
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-slate-500">Restaurant dashboard</p>
            <h2 className="text-3xl font-semibold text-slate-900">POS-inspired controls for owners, cashiers, and floor managers.</h2>
            <p className="text-base text-slate-600">
              Monitor every table, reroute tickets, and close the books with confidence. ServeFlow ties QR orders back to tables, printers, and accounting so nothing falls through during a rush.
            </p>
            <div className="space-y-4">
              {dashboardHighlights.map(({ icon: Icon, title, description }) => (
                <div key={title} className="flex gap-4 rounded-3xl border border-slate-100 p-4">
                  <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-emerald-50 text-emerald-700">
                    <Icon className="h-5 w-5" />
                  </div>
                  <div>
                    <p className="font-semibold text-slate-900">{title}</p>
                    <p className="text-sm text-slate-600">{description}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section id="demo" className="rounded-[40px] border border-dashed border-slate-200 bg-white/70 p-8 text-center shadow-inner">
          <p className="text-xs font-semibold uppercase tracking-[0.3em] text-slate-500">Ready to serve</p>
          <h3 className="mt-4 text-3xl font-semibold text-slate-900">Launch your digital menu & control desk in under a day.</h3>
          <p className="mx-auto mt-3 max-w-2xl text-base text-slate-600">
            We onboard local restaurants every week with branded QR assets, menu migration, and cashier onboarding materials. Bring the same polish as national delivery apps without giving up your margins.
          </p>
          <div className="mt-6 flex flex-wrap justify-center gap-3">
            <a
              href="mailto:hello@serveflow.app"
              className="inline-flex items-center gap-2 rounded-full bg-slate-900 px-6 py-3 text-sm font-semibold text-white"
            >
              Book a rollout call
              <ArrowRight className="h-4 w-4" />
            </a>
            <button
              type="button"
              onClick={() => scrollToSection('customer')}
              className="rounded-full border border-slate-200 px-6 py-3 text-sm font-semibold text-slate-700"
            >
              Explore live preview
            </button>
          </div>
        </section>
      </div>
    </div>
  )
}

export default App
