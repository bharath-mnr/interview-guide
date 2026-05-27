import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom'
import Navbar from './components/Navbar'
import Home from './pages/Home'
import JavaOOP from './pages/JavaOOP'
import RestAPI from './pages/RestAPI'
import SDEEssentials from './pages/SDEEssentials'
import LLD from './pages/LLD'
import SpringBoot from './pages/SpringBoot'
import SQL from './pages/SQL'

export default function App() {
  return (
    <BrowserRouter>
      <div className="min-h-screen flex flex-col">
        <Navbar />
        <main className="flex-1">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/java-oop" element={<JavaOOP />} />
            <Route path="/rest-api" element={<RestAPI />} />
            <Route path="/sde-essentials" element={<SDEEssentials />} />
            <Route path="/lld" element={<LLD />} />
            <Route path="/spring-boot" element={<SpringBoot />} />
            <Route path="/sql" element={<SQL />} />
            <Route path="*" element={<Navigate to="/" replace />} />
          </Routes>
        </main>
        <footer className="border-t border-white/5 py-6 text-center text-white/20 text-xs font-mono">
          DevPrep &mdash; Built for interview mastery &mdash; Node v22.14.0
        </footer>
      </div>
    </BrowserRouter>
  )
}