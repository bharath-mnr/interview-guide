import { NavLink, Link } from 'react-router-dom'

const links = [
  { to: '/java-oop', label: 'Java OOP', color: 'text-violet' },
  { to: '/rest-api', label: 'REST API', color: 'text-sky' },
  { to: '/sde-essentials', label: 'SDE Essentials', color: 'text-coral' },
]

export default function Navbar() {
  return (
    <header className="sticky top-0 z-50 border-b border-white/5 bg-ink-900/80 backdrop-blur-xl">
      <div className="max-w-7xl mx-auto px-6 h-16 flex items-center justify-between">
        <Link to="/" className="flex items-center gap-3 group">
          <div className="w-8 h-8 rounded-lg bg-acid flex items-center justify-center text-ink-900 font-mono font-bold text-sm group-hover:scale-110 transition-transform">
            &gt;_
          </div>
          <span className="font-display font-bold text-white tracking-tight">DevPrep</span>
        </Link>

        <nav className="hidden md:flex items-center gap-8">
          {links.map(({ to, label }) => (
            <NavLink
              key={to}
              to={to}
              className={({ isActive }) => `nav-link ${isActive ? 'active' : ''}`}
            >
              {label}
            </NavLink>
          ))}
        </nav>

        <div className="flex items-center gap-3">
          <span className="hidden sm:flex items-center gap-1.5 text-xs font-mono text-white/30">
            <span className="w-1.5 h-1.5 rounded-full bg-acid animate-pulse"></span>
            v22.14.0
          </span>
        </div>
      </div>

      {/* Mobile nav */}
      <div className="md:hidden border-t border-white/5 px-6 py-3 flex gap-6">
        {links.map(({ to, label }) => (
          <NavLink
            key={to}
            to={to}
            className={({ isActive }) => `text-xs font-mono ${isActive ? 'text-acid' : 'text-white/40'}`}
          >
            {label}
          </NavLink>
        ))}
      </div>
    </header>
  )
}
