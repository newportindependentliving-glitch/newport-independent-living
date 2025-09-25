import React from 'react'
import { motion } from 'framer-motion'
import { Helmet } from 'react-helmet'

export default function LandingPage() {
  return (
    <div className="min-h-screen bg-gradient-to-b from-slate-50 to-white text-slate-900 antialiased">
      <Helmet>
        <link rel="icon" type="image/png" href="/logo-newport.png" />
      </Helmet>
      <header className="max-w-6xl mx-auto px-6 py-6 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <img src="/logo-newport.png" alt="Newport Independent Living" className="w-14 h-14 object-contain" />
          <div>
            <h1 className="text-lg font-semibold">Newport Independent Living</h1>
            <p className="text-xs text-slate-500">Safe. Stable. Independent.</p>
          </div>
        </div>
        <nav className="hidden md:flex gap-6 items-center text-sm text-slate-600">
          <a href="#about" className="hover:text-slate-900">About</a>
          <a href="#intake" className="hover:text-slate-900">Intake Form</a>
          <a href="#contact" className="hover:text-slate-900">Contact</a>
        </nav>
      </header>
    </div>
  )
}
