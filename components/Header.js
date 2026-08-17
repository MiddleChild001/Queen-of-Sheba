"use client"
import Link from 'next/link'
import { useEffect, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'

export default function Header(){
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)

  useEffect(() => {
    const desktopQuery = window.matchMedia('(min-width: 977px)')
    const closeOnDesktop = () => {
      if (desktopQuery.matches) setMobileMenuOpen(false)
    }

    closeOnDesktop()
    desktopQuery.addEventListener('change', closeOnDesktop)
    return () => desktopQuery.removeEventListener('change', closeOnDesktop)
  }, [])

  return (
    <header className="sticky top-0 z-50 mx-auto flex w-full items-center justify-between border-b border-white/10 bg-[#121212]/95 px-6 py-4 backdrop-blur">
      <Link href="/" className="flex items-center gap-3"><i className="fa-solid fa-crown text-primary"></i><span className="font-extrabold">QUEEN OF SHEBA</span></Link>
      
      <nav className="hidden min-[977px]:flex gap-6 items-center text-sm font-medium">
        <Link href="/" className="hover:text-primary">HOME</Link>
        <Link href="/menu" className="hover:text-primary">MENU</Link>
        <Link href="/about" className="hover:text-primary">ABOUT</Link>
        <Link href="/specialties" className="hover:text-primary">SPECIALTIES</Link>
        <Link href="/hours-location" className="hover:text-primary">HOURS & LOCATION</Link>
        <Link href="/contact" className="hover:text-primary">CONTACT</Link>
      </nav>
      
      <div className="flex items-center gap-3">
        <Link href="/contact" className="hidden min-[977px]:inline-block bg-primary text-black px-4 py-2 rounded-full font-bold">ORDER ONLINE</Link>
        
        <button onClick={() => setMobileMenuOpen(!mobileMenuOpen)} className="relative z-[60] p-3 text-white min-[977px]:hidden" aria-label="Toggle menu" aria-expanded={mobileMenuOpen}>
          {mobileMenuOpen ? (
            <svg viewBox="0 0 24 24" className="h-7 w-7" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" aria-hidden="true">
              <path d="m6 6 12 12M18 6 6 18" />
            </svg>
          ) : (
            <svg viewBox="0 0 24 24" className="h-7 w-7" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" aria-hidden="true">
              <path d="M4 7h16M4 12h16M4 17h16" />
            </svg>
          )}
        </button>
      </div>

      <AnimatePresence>
        {mobileMenuOpen && (
          <>
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={() => setMobileMenuOpen(false)} className="fixed inset-0 z-40" />
            <motion.nav
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ duration: 0.3 }}
              className="fixed right-0 top-0 z-50 flex h-screen w-64 flex-col gap-6 bg-[#1E1E1E] px-6 pt-20 text-sm font-medium"
            >
              <Link href="/" onClick={() => setMobileMenuOpen(false)} className="hover:text-primary">HOME</Link>
              <Link href="/menu" onClick={() => setMobileMenuOpen(false)} className="hover:text-primary">MENU</Link>
              <Link href="/about" onClick={() => setMobileMenuOpen(false)} className="hover:text-primary">ABOUT</Link>
              <Link href="/specialties" onClick={() => setMobileMenuOpen(false)} className="hover:text-primary">SPECIALTIES</Link>
              <Link href="/hours-location" onClick={() => setMobileMenuOpen(false)} className="hover:text-primary">HOURS & LOCATION</Link>
              <Link href="/contact" onClick={() => setMobileMenuOpen(false)} className="hover:text-primary">CONTACT</Link>
              <Link href="/contact" onClick={() => setMobileMenuOpen(false)} className="mt-2 rounded-full bg-primary px-4 py-3 text-center font-bold text-black">ORDER ONLINE</Link>
            </motion.nav>
          </>
        )}
      </AnimatePresence>
    </header>
  )
}
