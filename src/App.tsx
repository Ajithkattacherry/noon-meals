import { useState } from 'react'
import {
  HashRouter,
  NavLink,
  Route,
  Routes,
  Navigate,
} from 'react-router-dom'
import { useSession } from './data/supabase'
import { supabase } from './data/supabase'
import { todayISO } from './lib/format'
import Dashboard from './screens/Dashboard'
import DailyMenu from './screens/DailyMenu'
import DailyReview from './screens/DailyReview'
import BudgetPlanner from './screens/BudgetPlanner'
import Ingredients from './screens/Ingredients'
import Purchases from './screens/Purchases'
import Recipes from './screens/Recipes'
import Reports from './screens/Reports'
import Login from './screens/Login'

function NavItem({ to, children, isActive }: { to: string; children: React.ReactNode; isActive?: boolean }) {
  return (
    <NavLink
      to={to}
      className={`
        block py-2 px-4 rounded-md text-sm font-medium transition-colors data-[state=active]:bg-primary data-[state=active]:text-white
        ${isActive ? 'text-primary' : 'text-gray-600 hover:text-primary'}
      `}
    >
      {children}
    </NavLink>
  )
}

function SidebarNav({ isOpen, onToggle }: { isOpen: boolean; onToggle: () => void }) {
  return (
    <nav className="fixed inset-0 z-50 bg-white shadow-lg transform transition-transform duration-300 ease-out md:translate-x-0 md:hidden" style={{ transform: isOpen ? 'translateX(0)' : 'translateX(-100%)' }}>
      <div className="flex items-center justify-between p-4">
        <h2 className="text-xl font-bold">Noon Meals</h2>
        <button
          type="button"
          className="p-2 rounded-md hover:bg-gray-100"
          onClick={onToggle}
          aria-label="Close menu"
        >
          ✕
        </button>
      </div>
      <ul className="flex flex-col py-4 space-y-2 px-2">
        <li>
          <NavItem to="/" isActive>
            Dashboard
          </NavItem>
        </li>
        <li>
          <NavItem to="/ingredients">Ingredients</NavItem>
        </li>
        <li>
          <NavItem to="/purchases">Purchases</NavItem>
        </li>
        <li>
          <NavItem to="/recipes">Recipes</NavItem>
        </li>
        <li>
          <NavItem to="/daily">Daily menu</NavItem>
        </li>
        <li>
          <NavItem to="/budget">Budget planner</NavItem>
        </li>
        <li>
          <NavItem to="/reports">Reports</NavItem>
        </li>
      </ul>
    </nav>
  )
}

function Shell({ children }: { children: React.ReactNode }) {
  const [isMenuOpen, setIsMenuOpen] = useState(false)

  return (
    <div className="app">
      <header className="app-header">
        <div className="app-header-inner">
          <div className="brand">
            <span className="brand-mark" aria-hidden="true">
              NM
            </span>
            <div>
              <strong>Noon Meals</strong>
              <span className="brand-subtitle">School meal expense tracker</span>
            </div>
          </div>

          <button
            type="button"
            className="md:hidden flex items-center justify-center p-2"
            onClick={() => setIsMenuOpen((v) => !v)}
            aria-label="Open menu"
          >
            <svg
              className="w-6 h-6"
              viewBox="0 0 24 24"
              fill="currentColor"
            >
              <path d="M3 12l2-2m2-2l2 2m2-2l2 2M19 15l-2-2m2-2l-2 2m2-2l-2 2" />
            </svg>
          </button>

          <nav className="app-nav" aria-label="Main">
            <NavLink to="/" end>
              Dashboard
            </NavLink>
            <NavLink to="/ingredients">Ingredients</NavLink>
            <NavLink to="/purchases">Purchases</NavLink>
            <NavLink to="/recipes">Recipes</NavLink>
            <NavLink to="/daily">Daily menu</NavLink>
            <NavLink to={`/review/${todayISO()}`}>Today's review</NavLink>
            <NavLink to="/budget">Budget planner</NavLink>
            <NavLink to="/reports">Reports</NavLink>
          </nav>

          <button
            type="button"
            className="btn btn-ghost btn-sm sign-out"
            onClick={() => {
              void supabase?.auth.signOut()
            }}
          >
            Sign out
          </button>
        </div>
      </header>

      <main className="app-main">{children}</main>

      {isMenuOpen && <SidebarNav isOpen={isMenuOpen} onToggle={() => setIsMenuOpen(false)} />}
    </div>
  )
}

export default function App() {
  const { session, loading } = useSession()

  if (loading) {
    return (
      <div className="app-loading" role="status">
        Loading…
      </div>
    )
  }

  if (!session) {
    return <Login />
  }

  return (
    <HashRouter>
      <Shell>
        <Routes>
          <Route path="/" element={<Dashboard />} />
          <Route path="/ingredients" element={<Ingredients />} />
          <Route path="/purchases" element={<Purchases />} />
          <Route path="/recipes" element={<Recipes />} />
          <Route path="/daily" element={<DailyMenu />} />
          <Route path="/review/:menuDate" element={<DailyReview />} />
          <Route path="/budget" element={<BudgetPlanner />} />
          <Route path="/reports" element={<Reports />} />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </Shell>
    </HashRouter>
  )
}