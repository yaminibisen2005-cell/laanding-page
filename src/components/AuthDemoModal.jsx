import { useEffect, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { Check, X } from 'lucide-react'

const modalCopy = {
  signup: {
    title: 'Start free with Clinote',
    subtitle: 'Create your clinic workspace in under two minutes.',
    button: 'Start Free',
    successTitle: 'Welcome to Clinote',
    successBody: 'Check your email for your clinic workspace activation link.',
  },
  demo: {
    title: 'Book a live clinic demo',
    subtitle: 'See Clinote in action in a focused 15-minute walkthrough.',
    button: 'Book Demo',
    successTitle: 'Demo request confirmed',
    successBody: 'Our clinical team will email calendar times within one business day.',
  },
  login: {
    title: 'Sign in to Clinote',
    subtitle: 'Access your schedule, patient records, and AI notes.',
    button: 'Continue',
    successTitle: 'Sign-in link sent',
    successBody: 'We sent a secure one-click sign-in link to your email.',
  },
}

export default function AuthDemoModal({ mode, onClose }) {
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [clinic, setClinic] = useState('')
  const [submitted, setSubmitted] = useState(false)

  useEffect(() => {
    setSubmitted(false)
    setName('')
    setEmail('')
    setClinic('')
  }, [mode])

  useEffect(() => {
    if (!mode) return
    const onKeyDown = (e) => {
      if (e.key === 'Escape') onClose()
    }
    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [mode, onClose])

  const copy = modalCopy[mode] || modalCopy.signup

  const handleSubmit = (e) => {
    e.preventDefault()
    setSubmitted(true)
  }

  return (
    <AnimatePresence>
      {mode && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#1F2937]/45 p-4 backdrop-blur-sm"
          onClick={onClose}
          role="dialog"
          aria-modal="true"
          aria-labelledby="modal-title"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.96, y: 12 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: 12 }}
            transition={{ duration: 0.22, ease: 'easeOut' }}
            className="shadow-soft relative w-full max-w-md rounded-[24px] border border-[#EAE5DC] bg-white p-7 sm:p-8"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={onClose}
              className="absolute top-4 right-4 flex h-8 w-8 items-center justify-center rounded-full text-[#9CA3AF] transition-colors hover:bg-[#F8F6F2] hover:text-[#1F2937] cursor-pointer"
              aria-label="Close modal"
            >
              <X className="h-4 w-4" />
            </button>

            {submitted ? (
              <div className="py-4 text-center">
                <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-2xl bg-[#155E52] text-white">
                  <Check className="h-6 w-6" />
                </div>
                <h3
                  id="modal-title"
                  className="mt-4 text-[22px] font-semibold text-[#1F2937]"
                >
                  {copy.successTitle}
                </h3>
                <p className="mt-2 text-[14px] text-[#6B7280]">
                  {copy.successBody}
                </p>
                <button
                  type="button"
                  onClick={onClose}
                  className="mt-6 w-full rounded-2xl bg-[#155E52] px-5 py-3 text-[14px] font-medium text-white hover:bg-[#114D43] cursor-pointer"
                >
                  Done
                </button>
              </div>
            ) : (
              <>
                <h3
                  id="modal-title"
                  className="pr-6 text-[22px] font-semibold tracking-tight text-[#1F2937]"
                >
                  {copy.title}
                </h3>
                <p className="mt-1.5 text-[14px] text-[#6B7280]">
                  {copy.subtitle}
                </p>

                <form onSubmit={handleSubmit} className="mt-6 space-y-4">
                  {mode !== 'login' && (
                    <div>
                      <label className="mb-1.5 block text-[12.5px] font-medium text-[#374151]">
                        Full Name
                      </label>
                      <input
                        type="text"
                        required
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        placeholder="Dr. Elena Vance"
                        className="w-full rounded-xl border border-[#E5DFD3] bg-[#F8F6F2]/60 px-3.5 py-2.5 text-[14px] text-[#1F2937] placeholder:text-[#9CA3AF] focus:border-[#155E52] focus:ring-2 focus:ring-[#155E52]/15 focus:outline-none"
                      />
                    </div>
                  )}

                  <div>
                    <label className="mb-1.5 block text-[12.5px] font-medium text-[#374151]">
                      Clinic Email
                    </label>
                    <input
                      type="email"
                      required
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="doctor@clinic.org"
                      className="w-full rounded-xl border border-[#E5DFD3] bg-[#F8F6F2]/60 px-3.5 py-2.5 text-[14px] text-[#1F2937] placeholder:text-[#9CA3AF] focus:border-[#155E52] focus:ring-2 focus:ring-[#155E52]/15 focus:outline-none"
                    />
                  </div>

                  {mode === 'demo' && (
                    <div>
                      <label className="mb-1.5 block text-[12.5px] font-medium text-[#374151]">
                        Clinic Name
                      </label>
                      <input
                        type="text"
                        required
                        value={clinic}
                        onChange={(e) => setClinic(e.target.value)}
                        placeholder="Oakridge Medical Group"
                        className="w-full rounded-xl border border-[#E5DFD3] bg-[#F8F6F2]/60 px-3.5 py-2.5 text-[14px] text-[#1F2937] placeholder:text-[#9CA3AF] focus:border-[#155E52] focus:ring-2 focus:ring-[#155E52]/15 focus:outline-none"
                      />
                    </div>
                  )}

                  <button
                    type="submit"
                    className="mt-2 w-full rounded-2xl bg-[#155E52] px-5 py-3.5 text-[14.5px] font-medium text-white transition-colors hover:bg-[#114D43] cursor-pointer"
                  >
                    {copy.button}
                  </button>
                </form>
              </>
            )}
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
