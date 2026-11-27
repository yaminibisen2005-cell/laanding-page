import { motion } from 'framer-motion'
import { Check } from 'lucide-react'

const plans = [
  {
    name: 'Starter',
    price: '₹0',
    period: '/month',
    highlighted: false,
    cta: 'Start Free',
    action: 'signup',
    features: [
      'Up to 40 AI notes / month',
      'Smart scheduling calendar',
      'Encrypted patient records',
    ],
  },
  {
    name: 'Professional',
    price: '₹2,499',
    period: '/month',
    highlighted: true,
    cta: 'Start Free',
    action: 'signup',
    features: [
      'Unlimited AI medical notes',
      'WhatsApp appointment reminders',
      'Digital prescriptions & e-Rx',
      'Clinic analytics dashboard',
    ],
  },
  {
    name: 'Enterprise',
    price: '₹6,999',
    period: '/month',
    highlighted: false,
    cta: 'Book Demo',
    action: 'demo',
    features: [
      'Multi-doctor clinic support',
      'Role-based access & audit logs',
      'Dedicated onboarding specialist',
      '99.9% uptime SLA',
    ],
  },
]

export default function Pricing({ onOpenModal }) {
  return (
    <section id="pricing" className="bg-[#F8F6F2] py-24 sm:py-28">
      <div className="mx-auto max-w-7xl px-6 sm:px-10">
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.6 }}
          className="mx-auto max-w-xl text-center"
        >
          <span className="inline-flex rounded-full bg-[#155E52]/10 px-3.5 py-1 text-[12px] font-medium text-[#155E52]">
            Pricing
          </span>
          <h2 className="mt-4 text-[32px] font-semibold tracking-[-0.03em] text-[#1F2937] sm:text-[40px]">
            Simple plans for every clinic.
          </h2>
        </motion.div>

        <div className="mt-14 grid grid-cols-1 gap-6 lg:grid-cols-3">
          {plans.map((plan, idx) => (
            <motion.div
              key={plan.name}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.5, delay: idx * 0.08 }}
              whileHover={{ y: -5 }}
              className={`flex flex-col justify-between rounded-[24px] border p-8 ${
                plan.highlighted
                  ? 'border-[#155E52] bg-[#155E52] text-white shadow-[0_28px_60px_-18px_rgba(21,94,82,0.38)]'
                  : 'shadow-soft border-[#EAE5DC] bg-white text-[#1F2937]'
              }`}
            >
              <div>
                <div className="flex items-center justify-between">
                  <h3 className="text-[20px] font-semibold">{plan.name}</h3>
                  {plan.highlighted && (
                    <span className="rounded-full bg-[#E77C62] px-2.5 py-0.5 text-[11px] font-medium text-white">
                      Popular
                    </span>
                  )}
                </div>

                <div className="mt-6 flex items-baseline gap-1">
                  <span className="text-[42px] font-semibold tracking-tight">
                    {plan.price}
                  </span>
                  <span
                    className={`text-[14px] ${
                      plan.highlighted ? 'text-white/75' : 'text-[#6B7280]'
                    }`}
                  >
                    {plan.period}
                  </span>
                </div>

                <ul className="mt-7 space-y-3.5">
                  {plan.features.map((feat) => (
                    <li
                      key={feat}
                      className={`flex items-center gap-2.5 text-[14px] ${
                        plan.highlighted ? 'text-white/90' : 'text-[#4B5563]'
                      }`}
                    >
                      <Check
                        className={`h-4 w-4 shrink-0 ${
                          plan.highlighted ? 'text-[#E77C62]' : 'text-[#155E52]'
                        }`}
                      />
                      <span>{feat}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <motion.button
                type="button"
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                onClick={() => onOpenModal(plan.action)}
                className={`mt-9 w-full rounded-2xl px-5 py-3.5 text-[14px] font-medium transition-colors cursor-pointer ${
                  plan.highlighted
                    ? 'bg-white text-[#155E52] hover:bg-[#F8F6F2]'
                    : 'bg-[#155E52] text-white hover:bg-[#114D43]'
                }`}
              >
                {plan.cta}
              </motion.button>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
