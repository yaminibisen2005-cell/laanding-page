import { useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { Plus } from 'lucide-react'

const faqs = [
  {
    q: 'How fast can I set up my clinic on Clinote?',
    a: 'Under five minutes. Create your clinic, add doctors, and start accepting bookings immediately.',
  },
  {
    q: 'Is patient data HIPAA compliant and encrypted?',
    a: 'Yes. All records, notes, and prescriptions are protected with AES-256 encryption and strict HIPAA safeguards.',
  },
  {
    q: 'How do AI Medical Notes work during visits?',
    a: 'Clinote turns your consultation summary into a structured SOAP note ready for one-click approval.',
  },
  {
    q: 'Do patients receive automatic appointment reminders?',
    a: 'Yes. Automated WhatsApp and SMS reminders confirm upcoming visits and reduce no-shows.',
  },
  {
    q: 'Can I import my existing patient records?',
    a: 'Yes. Upload CSV or EHR exports directly during setup with guided assistance.',
  },
  {
    q: 'Can I cancel or switch plans anytime?',
    a: 'Yes. You can upgrade, downgrade, or cancel your subscription at any time with zero lock-in.',
  },
]

export default function FAQ() {
  const [openIndex, setOpenIndex] = useState(0)

  return (
    <section className="bg-white py-24 sm:py-28">
      <div className="mx-auto max-w-3xl px-6 sm:px-10">
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.6 }}
          className="text-center"
        >
          <span className="inline-flex rounded-full bg-[#155E52]/10 px-3.5 py-1 text-[12px] font-medium text-[#155E52]">
            FAQ
          </span>
          <h2 className="mt-4 text-[32px] font-semibold tracking-[-0.03em] text-[#1F2937] sm:text-[40px]">
            Common questions.
          </h2>
        </motion.div>

        <div className="mt-12 space-y-3">
          {faqs.map((item, idx) => {
            const isOpen = openIndex === idx
            return (
              <div
                key={item.q}
                className="overflow-hidden rounded-[20px] border border-[#EAE5DC] bg-[#F8F6F2]/60 transition-colors hover:bg-[#F8F6F2]"
              >
                <button
                  type="button"
                  onClick={() => setOpenIndex(isOpen ? null : idx)}
                  className="flex w-full items-center justify-between gap-4 px-6 py-5 text-left cursor-pointer"
                  aria-expanded={isOpen}
                >
                  <span className="text-[15.5px] font-medium text-[#1F2937]">
                    {item.q}
                  </span>
                  <motion.span
                    animate={{ rotate: isOpen ? 45 : 0 }}
                    transition={{ duration: 0.2 }}
                    className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-white text-[#155E52] shadow-2xs"
                  >
                    <Plus className="h-4 w-4" />
                  </motion.span>
                </button>

                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.25, ease: 'easeInOut' }}
                      className="overflow-hidden"
                    >
                      <p className="px-6 pb-5 text-[14.5px] leading-relaxed text-[#4B5563]">
                        {item.a}
                      </p>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
