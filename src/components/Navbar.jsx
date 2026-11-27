import { useEffect, useState } from 'react'
import { motion } from 'framer-motion'
import { Menu, X } from 'lucide-react'

const navLinks = [
  { label: 'Features', href: '#features' },
  { label: 'Solutions', href: '#solutions' },
  { label: 'Pricing', href: '#pricing' },
  { label: 'About', href: '#about' },
]

export function ClinoteLogo({ light = false }) {
  return (
    <a
      href="#"
      className="group inline-flex items-center gap-2.5 focus:outline-none"
      aria-label="Clinote home"
    >
      <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#155E52] text-[#F8F6F2] shadow-sm transition-transform duration-200 group-hover:scale-105">
        <svg
          width="18"
          height="18"
          viewBox="0 0 24 24"
          fill="none"
          aria-hidden="true"
        >
          <path
            d="M12 4.5V19.5M4.5 12H19.5"
            stroke="currentColor"
            strokeWidth="2.4"
            strokeLinecap="round"
          />
          <circle cx="17.5" cy="6.5" r="2.2" fill="#E77C62" />
        </svg>
      </span>
      <span
        className={`text-[19px] font-semibold tracking-[-0.025em] transition-colors duration-300 ${
          light ? 'text-white' : 'text-[#1F2937]'
        }`}
      >
        Clinote
      </span>
    </a>
  )
}

export default function Navbar({ onOpenModal }) {
  const [scrolled, setScrolled] = useState(false)
  const [mobileOpen, setMobileOpen] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  const isLightOverHero = !scrolled && !mobileOpen

  return (
    <header
      className={`fixed top-0 right-0 left-0 z-50 w-full transition-all duration-300 ${
        scrolled || mobileOpen
          ? 'border-b border-[#E5E0D5]/80 bg-[#F8F6F2]/80 shadow-[0_8px_30px_-14px_rgba(31,41,55,0.12)] backdrop-blur-xl'
          : 'border-b border-transparent bg-transparent'
      }`}
    >
      <div className="mx-auto flex h-[76px] max-w-7xl items-center justify-between px-6 sm:px-10">
        <ClinoteLogo light={isLightOverHero} />

        {/* Center Links */}
        <nav className="hidden items-center gap-9 md:flex" aria-label="Primary">
          {navLinks.map((item) => (
            <a
              key={item.label}
              href={item.href}
              className={`text-[14px] font-medium transition-colors duration-200 ${
                isLightOverHero
                  ? 'text-white/85 hover:text-white'
                  : 'text-[#4B5563] hover:text-[#155E52]'
              }`}
            >
              {item.label}
            </a>
          ))}
        </nav>

        {/* Right Actions */}
        <div className="hidden items-center gap-3 md:flex">
          <button
            type="button"
            onClick={() => onOpenModal('login')}
            className={`rounded-xl px-4 py-2 text-[14px] font-medium transition-colors duration-200 cursor-pointer ${
              isLightOverHero
                ? 'text-white/90 hover:bg-white/10 hover:text-white'
                : 'text-[#1F2937] hover:bg-white/75'
            }`}
          >
            Login
          </button>
          <motion.button
            type="button"
            whileHover={{ scale: 1.03 }}
            whileTap={{ scale: 0.98 }}
            onClick={() => onOpenModal('signup')}
            className="rounded-xl bg-[#155E52] px-5 py-2.5 text-[14px] font-medium text-white shadow-[0_8px_20px_-6px_rgba(21,94,82,0.45)] transition-colors hover:bg-[#114D43] cursor-pointer"
          >
            Start Free
          </motion.button>
        </div>

        {/* Mobile Toggle */}
        <button
          type="button"
          onClick={() => setMobileOpen((prev) => !prev)}
          className={`inline-flex h-10 w-10 items-center justify-center rounded-xl border transition-colors md:hidden cursor-pointer ${
            isLightOverHero
              ? 'border-white/25 bg-white/10 text-white backdrop-blur-md'
              : 'border-[#E5E0D5] bg-white/85 text-[#1F2937]'
          }`}
          aria-label={mobileOpen ? 'Close menu' : 'Open menu'}
          aria-expanded={mobileOpen}
        >
          {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      {/* Mobile Drawer */}
      <div
        className={`overflow-hidden border-t border-[#E5E0D5] bg-[#F8F6F2]/95 backdrop-blur-xl transition-all duration-200 md:hidden ${
          mobileOpen ? 'max-h-96 opacity-100' : 'max-h-0 border-t-0 opacity-0'
        }`}
      >
        <div className="space-y-1 px-6 py-4">
          {navLinks.map((item) => (
            <a
              key={item.label}
              href={item.href}
              onClick={() => setMobileOpen(false)}
              className="block rounded-xl px-3 py-2.5 text-sm font-medium text-[#4B5563] hover:bg-white hover:text-[#155E52]"
            >
              {item.label}
            </a>
          ))}
          <div className="mt-3 flex flex-col gap-2.5 border-t border-[#E5E0D5] pt-3">
            <button
              type="button"
              onClick={() => {
                setMobileOpen(false)
                onOpenModal('login')
              }}
              className="w-full rounded-xl border border-[#E5E0D5] bg-white px-4 py-2.5 text-sm font-medium text-[#1F2937] cursor-pointer"
            >
              Login
            </button>
            <button
              type="button"
              onClick={() => {
                setMobileOpen(false)
                onOpenModal('signup')
              }}
              className="w-full rounded-xl bg-[#155E52] px-4 py-2.5 text-sm font-medium text-white cursor-pointer"
            >
              Start Free
            </button>
          </div>
        </div>
      </div>
    </header>
  )
}
