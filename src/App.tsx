import { useState } from 'react'
import {
  HashRouter,
  NavLink,
  Route,
  Routes,
  Navigate,
} from 'react-router-dom'
import { supabase, useSession } from './data/supabase'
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

function MobileMenu({
  open,
  onClose,
}: {
  open: boolean
  onClose: () => void
}) {
  if (!open) return null

  return (
    <>
      <div className="mobile-menu-backdrop" onClick={onClose} aria-hidden="true" />
      <nav className="mobile-menu" aria-label="Mobile navigation">
        <div className="mobile-menu-header">
          <span className="brand-mark" aria-hidden="true">
            NM
          </span>
          <strong>Noon Meals</strong>
          <button
            type="button"
            className="mobile-menu-close"
            onClick={onClose}
            aria-label="Close menu"
          >
            ✕
          </button>
        </div>

        <div className="mobile-menu-links">
          <NavLink to="/" end onClick={onClose}>
            Dashboard
          </NavLink>
          <NavLink to="/ingredients" onClick={onClose}>
            Ingredients
          </NavLink>
          <NavLink to="/purchases" onClick={onClose}>
            Purchases
          </NavLink>
          <NavLink to="/recipes" onClick={onClose}>
            Recipes
          </NavLink>
          <NavLink to="/daily" onClick={onClose}>
            Daily menu
          </NavLink>
          <NavLink to={`/review/${todayISO()}`} onClick={onClose}>
            Today’s review
          </NavLink>
          <NavLink to="/budget" onClick={onClose}>
            Budget planner
          </NavLink>
          <NavLink to="/reports" onClick={onClose}>
            Reports
          </NavLink>
        </div>

        <button
          type="button"
          className="btn btn-ghost mobile-menu-signout"
          onClick={() => {
            onClose()
            void supabase?.auth.signOut()
          }}
        >
          Sign out
        </button>
      </nav>
    </>
  )
}

function Shell({ children }: { children: React.ReactNode }) {
  const [menuOpen, setMenuOpen] = useState(false)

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
            className="menu-toggle"
            aria-label={menuOpen ? 'Close menu' : 'Open menu'}
            aria-expanded={menuOpen}
            onClick={() => setMenuOpen((open) => !open)}
          >
            <span className="menu-toggle-bar" />
            <span className="menu-toggle-bar" />
            <span className="menu-toggle-bar" />
          </button>

          <nav className="app-nav" aria-label="Main">
            <NavLink to="/" end>
              Dashboard
            </NavLink>
            <NavLink to="/ingredients">Ingredients</NavLink>
            <NavLink to="/purchases">Purchases</NavLink>
            <NavLink to="/recipes">Recipes</NavLink>
            <NavLink to="/daily">Daily menu</NavLink>
            <NavLink to={`/review/${todayISO()}`}>Today’s review</NavLink>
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

      <MobileMenu open={menuOpen} onClose={() => setMenuOpen(false)} />

      <main className="app-main">{children}</main>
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
