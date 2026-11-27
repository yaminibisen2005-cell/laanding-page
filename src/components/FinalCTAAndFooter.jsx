import { useRef } from 'react'
import { motion, useScroll, useTransform } from 'framer-motion'
import { ArrowRight } from 'lucide-react'
import { ClinoteLogo } from './Navbar'

const footerColumns = [
  {
    title: 'Product',
    links: [
      { label: 'Smart Scheduling', href: '#features' },
      { label: 'AI Medical Notes', href: '#features' },
      { label: 'Patient Records', href: '#solutions' },
      { label: 'Pricing', href: '#pricing' },
    ],
  },
  {
    title: 'Company',
    links: [
      { label: 'About', href: '#about' },
      { label: 'Careers', href: '#about' },
      { label: 'Clinics', href: '#solutions' },
      { label: 'Contact', href: '#about' },
    ],
  },
  {
    title: 'Resources',
    links: [
      { label: 'Help Center', href: '#about' },
      { label: 'HIPAA Guide', href: '#about' },
      { label: 'API Docs', href: '#about' },
      { label: 'Status', href: '#about' },
    ],
  },
  {
    title: 'Legal',
    links: [
      { label: 'Privacy Policy', href: '#about' },
      { label: 'Terms of Service', href: '#about' },
      { label: 'Security', href: '#about' },
      { label: 'BAA', href: '#about' },
    ],
  },
]

export default function FinalCTAAndFooter({ onOpenModal }) {
  const ctaRef = useRef(null)
  const { scrollYProgress } = useScroll({
    target: ctaRef,
    offset: ['start end', 'end start'],
  })
  const floatY1 = useTransform(scrollYProgress, [0, 1], [-24, 28])
  const floatY2 = useTransform(scrollYProgress, [0, 1], [24, -28])

  return (
    <>
      {/* 11. Final CTA */}
      <section id="about" ref={ctaRef} className="bg-[#F8F6F2] py-20 sm:py-24">
        <div className="mx-auto max-w-7xl px-6 sm:px-10">
          <motion.div
            initial={{ opacity: 0, y: 22 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.65 }}
            className="relative overflow-hidden rounded-[28px] bg-gradient-to-br from-[#155E52] via-[#125147] to-[#0E3F37] px-8 py-16 text-center text-white shadow-[0_32px_70px_-24px_rgba(21,94,82,0.5)] sm:px-16 sm:py-24"
          >
            {/* Floating Parallax Shapes */}
            <motion.div
              style={{ y: floatY1 }}
              className="pointer-events-none absolute -top-16 -left-16 h-64 w-64 rounded-full bg-[#E77C62]/25 blur-3xl"
              aria-hidden="true"
            />
            <motion.div
              style={{ y: floatY2 }}
              className="pointer-events-none absolute -right-16 -bottom-16 h-72 w-72 rounded-full bg-white/12 blur-3xl"
              aria-hidden="true"
            />

            <div className="relative z-10 mx-auto max-w-2xl">
              <h2 className="text-[34px] font-semibold leading-[1.1] tracking-[-0.03em] sm:text-[46px]">
                Ready to Modernize Your Clinic?
              </h2>
              <p className="mt-4 text-[16.5px] text-white/80 sm:text-[18px]">
                Start managing appointments with AI today.
              </p>

              <motion.button
                type="button"
                whileHover={{ scale: 1.03 }}
                whileTap={{ scale: 0.97 }}
                onClick={() => onOpenModal('signup')}
                className="group mt-9 inline-flex items-center justify-center gap-2.5 rounded-2xl bg-[#E77C62] px-9 py-4 text-[15.5px] font-semibold text-white shadow-[0_14px_30px_-8px_rgba(231,124,98,0.55)] transition-colors hover:bg-[#DC6D53] cursor-pointer"
              >
                Start Free
                <ArrowRight className="h-4.5 w-4.5 transition-transform duration-200 group-hover:translate-x-0.5" />
              </motion.button>
            </div>
          </motion.div>
        </div>
      </section>

      {/* 12. Footer */}
      <footer className="border-t border-[#EAE5DC] bg-[#F8F6F2] pt-16 pb-12">
        <div className="mx-auto max-w-7xl px-6 sm:px-10">
          <div className="grid grid-cols-2 gap-10 md:grid-cols-6">
            {/* Brand & Socials */}
            <div className="col-span-2">
              <ClinoteLogo />
              <p className="mt-4 max-w-xs text-[13.5px] leading-relaxed text-[#6B7280]">
                AI-powered clinic management for modern healthcare teams.
              </p>

              <div className="mt-6 flex items-center gap-3">
                {/* X / Twitter */}
                <a
                  href="#about"
                  aria-label="Clinote on X"
                  className="flex h-9 w-9 items-center justify-center rounded-xl border border-[#E5DFD3] bg-white text-[#4B5563] transition-colors hover:border-[#155E52]/40 hover:text-[#155E52]"
                >
                  <svg className="h-4 w-4" viewBox="0 0 24 24" fill="currentColor">
                    <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
                  </svg>
                </a>
                {/* LinkedIn */}
                <a
                  href="#about"
                  aria-label="Clinote on LinkedIn"
                  className="flex h-9 w-9 items-center justify-center rounded-xl border border-[#E5DFD3] bg-white text-[#4B5563] transition-colors hover:border-[#155E52]/40 hover:text-[#155E52]"
                >
                  <svg className="h-4 w-4" viewBox="0 0 24 24" fill="currentColor">
                    <path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.75M6.88 8.56a1.68 1.68 0 0 0 1.68-1.68c0-.93-.75-1.69-1.68-1.69a1.69 1.69 0 0 0-1.69 1.69c0 .93.76 1.68 1.69 1.68m1.39 9.94v-8.37H5.5v8.37h2.77Z" />
                  </svg>
                </a>
                {/* GitHub / Health Tech */}
                <a
                  href="#about"
                  aria-label="Clinote Instagram"
                  className="flex h-9 w-9 items-center justify-center rounded-xl border border-[#E5DFD3] bg-white text-[#4B5563] transition-colors hover:border-[#155E52]/40 hover:text-[#155E52]"
                >
                  <svg className="h-4 w-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <rect x="3" y="3" width="18" height="18" rx="5" />
                    <circle cx="12" cy="12" r="4" />
                    <circle cx="17.5" cy="6.5" r="0.8" fill="currentColor" />
                  </svg>
                </a>
              </div>
            </div>

            {/* 4 Footer Columns */}
            {footerColumns.map((col) => (
              <div key={col.title}>
                <h3 className="text-[13px] font-semibold text-[#1F2937]">
                  {col.title}
                </h3>
                <ul className="mt-4 space-y-2.5">
                  {col.links.map((link) => (
                    <li key={link.label}>
                      <a
                        href={link.href}
                        className="text-[13.5px] text-[#6B7280] transition-colors hover:text-[#155E52]"
                      >
                        {link.label}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>

          <div className="mt-12 flex flex-col items-center justify-between gap-3 border-t border-[#EAE5DC] pt-6 text-[12.5px] text-[#9CA3AF] sm:flex-row">
            <span>© {new Date().getFullYear()} Clinote Inc. All rights reserved.</span>
            <span>HIPAA-Ready · Built for Modern Clinics</span>
          </div>
        </div>
      </footer>
    </>
  )
}
