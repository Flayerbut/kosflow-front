import { NavLink, Outlet } from 'react-router-dom'
import { LayoutDashboard, ArrowLeftRight, Wallet } from 'lucide-react'

const MENU = [
  { to: '/', label: 'Dashboard', ikon: LayoutDashboard },
  { to: '/transaksi', label: 'Transaksi', ikon: ArrowLeftRight },
]

function kelasMenuSamping({ isActive }) {
  return `flex items-center gap-3 rounded-xl px-4 py-2.5 text-sm font-semibold transition ${
    isActive
      ? 'bg-teal-600 text-white shadow-sm'
      : 'text-slate-600 hover:bg-teal-50 hover:text-teal-700'
  }`
}

function kelasMenuBawah({ isActive }) {
  return `flex flex-1 flex-col items-center gap-1 py-2 text-xs font-semibold ${
    isActive ? 'text-teal-700' : 'text-slate-500'
  }`
}

function Logo() {
  return (
    <div className="flex items-center gap-3">
      <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-teal-600 text-white">
        <Wallet size={20} />
      </div>
      <div>
        <p className="text-lg font-extrabold leading-tight">KosFlow</p>
        <p className="text-xs text-slate-500">Keuangan anak kos</p>
      </div>
    </div>
  )
}

function Layout() {
  return (
    <div className="min-h-screen bg-slate-50 text-slate-800 md:flex">
      <aside className="hidden w-64 shrink-0 flex-col border-r border-slate-200 bg-white p-5 md:sticky md:top-0 md:flex md:h-screen md:overflow-y-auto">
        <div className="mb-8">
          <Logo />
        </div>
        <nav className="space-y-1" aria-label="Menu utama">
          {MENU.map(({ to, label, ikon: Ikon }) => (
            <NavLink key={to} to={to} end className={kelasMenuSamping}>
              <Ikon size={18} />
              {label}
            </NavLink>
          ))}
        </nav>
        <p className="mt-auto text-xs text-slate-400">&copy; 2026 KosFlow</p>
      </aside>

      <div className="flex min-h-screen flex-1 flex-col">
        <header className="sticky top-0 z-10 border-b border-slate-200 bg-white px-4 py-3 md:hidden">
          <Logo />
        </header>

        <main className="mx-auto w-full max-w-5xl flex-1 px-4 py-6 pb-24 md:px-8 md:pb-8">
          <Outlet />
        </main>

        <nav
          className="fixed inset-x-0 bottom-0 z-10 flex border-t border-slate-200 bg-white md:hidden"
          aria-label="Menu bawah"
        >
          {MENU.map(({ to, label, ikon: Ikon }) => (
            <NavLink key={to} to={to} end className={kelasMenuBawah}>
              <Ikon size={20} />
              {label}
            </NavLink>
          ))}
        </nav>
      </div>
    </div>
  )
}

export default Layout