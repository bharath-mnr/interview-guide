import { Link } from 'react-router-dom'

const guides = [
  {
    to: '/java-oop',
    label: '01',
    title: 'Java OOP',
    subtitle: 'Complete Interview Guide',
    description: '26 topics covering 4 pillars, SOLID principles, design patterns, inheritance, polymorphism, and more.',
    topics: ['4 Pillars', 'Inheritance', 'Polymorphism', 'SOLID', 'Design Patterns', 'Interfaces'],
    color: 'violet',
    accent: '#9B6FFF',
    count: 26,
  },
  {
    to: '/rest-api',
    label: '02',
    title: 'REST API',
    subtitle: 'Complete Interview Guide',
    description: '19 topics from fundamentals to advanced — HTTP, auth, security, caching, rate limiting, HATEOAS.',
    topics: ['HTTP Methods', 'Auth & JWT', 'CORS', 'Caching', 'Pagination', 'Rate Limiting'],
    color: 'sky',
    accent: '#00C2FF',
    count: 19,
  },
  {
    to: '/sde-essentials',
    label: '03',
    title: 'SDE Essentials',
    subtitle: 'Real-World Developer Guide',
    description: '30 production-level topics on folder structure, CORS, Docker, Git, deployment, and auth flows.',
    topics: ['React + Vite', 'Spring Boot', 'Docker', 'Git Workflow', 'Auth Flow', 'Deployment'],
    color: 'coral',
    accent: '#FF6B6B',
    count: 30,
  },
  {
    to: '/lld',
    label: '04',
    title: 'Low Level Design',
    subtitle: 'Complete Interview Guide',
    description: 'System design from the ground up — class diagrams, design patterns, SOLID principles, and real-world LLD problems.',
    topics: ['SOLID', 'Class Diagrams', 'Design Patterns', 'UML', 'OOP Modeling', 'Case Studies'],
    color: 'amber',
    accent: '#F59E0B',
    count: 'LLD',
  },
  {
    to: '/spring-boot',
    label: '05',
    title: 'Spring Boot',
    subtitle: 'Complete Interview Guide',
    description: 'Core to advanced Spring Boot — IoC, DI, AOP, REST, JPA, Spring Security, and production configurations.',
    topics: ['IoC & DI', 'AOP', 'Spring MVC', 'JPA & Hibernate', 'Security', 'Actuator'],
    color: 'emerald',
    accent: '#34D399',
    count: 'SB',
  },
  {
    to: '/sql',
    label: '06',
    title: 'SQL',
    subtitle: 'Complete Interview Guide',
    description: 'From basic queries to advanced optimization — joins, indexes, transactions, stored procedures, and DB design.',
    topics: ['DDL & DML', 'Joins', 'Indexes', 'Transactions', 'Stored Procs', 'Normalization'],
    color: 'blue',
    accent: '#60A5FA',
    count: 'SQL',
  },
]

const stats = [
  { value: '75+', label: 'Total Topics' },
  { value: '6', label: 'Complete Guides' },
  { value: '100%', label: 'Interview Ready' },
]

export default function Home() {
  return (
    <div className="max-w-7xl mx-auto px-6 py-16">

      {/* Hero */}
      <div className="mb-20 animate-fade-up">
        <p className="section-label mb-4">Interview Preparation</p>
        <h1 className="font-display font-extrabold text-5xl md:text-7xl tracking-tight leading-none mb-6">
          Crack Every<br />
          <span className="text-acid">Dev Interview.</span>
        </h1>
        <p className="text-white/50 text-lg max-w-xl font-body">
          Production-level guides on Java OOP, REST APIs, LLD, Spring Boot, SQL, and real-world SDE essentials — crafted to get you day-1 ready.
        </p>

        <div className="mt-8 flex flex-wrap gap-4">
          <Link to="/java-oop" className="btn-primary">Start with Java OOP →</Link>
          <Link to="/sde-essentials" className="btn-ghost">SDE Essentials</Link>
        </div>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-3 gap-4 mb-16">
        {stats.map(({ value, label }) => (
          <div key={label} className="card-glass p-6 text-center rounded-2xl">
            <div className="font-display font-extrabold text-3xl text-acid mb-1">{value}</div>
            <div className="text-white/40 text-xs font-mono uppercase tracking-widest">{label}</div>
          </div>
        ))}
      </div>

      {/* Guide Cards */}
      <div className="grid md:grid-cols-3 gap-6">
        {guides.map((g, i) => (
          <Link
            to={g.to}
            key={g.to}
            className="card-glass rounded-2xl p-6 group hover:border-white/10 transition-all duration-300 hover:-translate-y-1"
            style={{ animationDelay: `${i * 0.1}s` }}
          >
            <div className="flex items-start justify-between mb-5">
              <span className="font-mono text-xs text-white/20">{g.label}</span>
              <span
                className="tag-pill"
                style={{ background: `${g.accent}18`, color: g.accent, border: `1px solid ${g.accent}30` }}
              >
                {typeof g.count === 'number' ? `${g.count} topics` : g.count}
              </span>
            </div>

            <h2 className="font-display font-extrabold text-2xl mb-1 group-hover:text-acid transition-colors">
              {g.title}
            </h2>
            <p className="text-white/30 text-xs font-mono mb-3">{g.subtitle}</p>
            <p className="text-white/60 text-sm leading-relaxed mb-5">{g.description}</p>

            <div className="flex flex-wrap gap-2 mb-6">
              {g.topics.map(t => (
                <span key={t} className="tag-pill bg-white/5 text-white/40 border border-white/5">{t}</span>
              ))}
            </div>

            <div
              className="flex items-center gap-2 text-xs font-mono font-medium transition-colors"
              style={{ color: g.accent }}
            >
              Open Guide
              <span className="group-hover:translate-x-1 transition-transform">→</span>
            </div>
          </Link>
        ))}
      </div>

      {/* Bottom CTA */}
      <div className="mt-20 card-glass rounded-3xl p-10 flex flex-col md:flex-row items-center justify-between gap-6">
        <div>
          <p className="section-label mb-2">Day-1 Ready</p>
          <h3 className="font-display font-extrabold text-3xl">Built for Bangalore & beyond.</h3>
          <p className="text-white/40 mt-2 text-sm">SDE • Java Full Stack • AI/LLM • Backend roles across India</p>
        </div>
        <Link to="/sde-essentials" className="btn-primary shrink-0">
          Jump to SDE Essentials →
        </Link>
      </div>
    </div>
  )
}