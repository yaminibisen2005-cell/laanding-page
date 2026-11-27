import { useEffect, useRef, useState } from 'react'
import { motion, useInView } from 'framer-motion'
import { CalendarCheck2, Star, Stethoscope, Zap } from 'lucide-react'

const stats = [
  {
    target: 2000,
    suffix: '+',
    label: 'Doctors',
    decimals: 0,
    icon: Stethoscope,
  },
  {
    target: 50,
    suffix: 'K+',
    label: 'Appointments',
    decimals: 0,
    icon: CalendarCheck2,
  },
  {
    target: 99.9,
    suffix: '%',
    label: 'Uptime',
    decimals: 1,
    icon: Zap,
  },
  {
    target: 4.9,
    suffix: '★',
    label: 'Rating',
    decimals: 1,
    icon: Star,
  },
]

function AnimatedNumber({ target, suffix, decimals }) {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, amount: 0.35 })
  const [value, setValue] = useState(0)

  useEffect(() => {
    if (!inView) return
    const duration = 1100
    const start = performance.now()
    let frame

    const step = (now) => {
      const progress = Math.min((now - start) / duration, 1)
      const eased = 1 - Math.pow(1 - progress, 3)
      setValue(target * eased)
      if (progress < 1) {
        frame = requestAnimationFrame(step)
      }
    }

    frame = requestAnimationFrame(step)
    return () => cancelAnimationFrame(frame)
  }, [inView, target])

  const formatted =
    decimals > 0 ? value.toFixed(decimals) : Math.round(value).toString()

  return (
    <span ref={ref}>
      {formatted}
      {suffix}
    </span>
  )
}

export default function Statistics() {
  return (
    <section
      className="relative overflow-hidden border-y border-[#E2EFEC] py-12 sm:py-14"
      style={{
        background: 'linear-gradient(180deg, #F8FCFB 0%, #F2F8F6 100%)',
      }}
    >
      {/* Very Faint SaaS Grid */}
      <div
        className="pointer-events-none absolute inset-0"
        style={{
          backgroundImage:
            'linear-gradient(to right, rgba(15, 118, 110, 0.035) 1px, transparent 1px), linear-gradient(to bottom, rgba(15, 118, 110, 0.035) 1px, transparent 1px)',
          backgroundSize: '36px 36px',
        }}
        aria-hidden="true"
      />

      {/* Light Radial Glow Behind Center Statistics */}
      <div
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            'radial-gradient(ellipse 65% 75% at 50% 50%, rgba(20, 184, 166, 0.12) 0%, transparent 72%)',
        }}
        aria-hidden="true"
      />

      {/* Subtle Medical-Inspired Vector Pattern (4.5% Opacity) */}
      <svg
        viewBox="0 0 1200 220"
        fill="none"
        preserveAspectRatio="xMidYMid slice"
        className="pointer-events-none absolute inset-0 h-full w-full opacity-[0.045]"
        aria-hidden="true"
      >
        {/* Soft Curved Lines */}
        <path
          d="M -40 165 Q 240 60 560 140 T 1240 85"
          stroke="#0F766E"
          strokeWidth="1.5"
        />
        <path
          d="M -40 55 Q 310 155 680 65 T 1240 155"
          stroke="#14B8A6"
          strokeWidth="1.2"
        />

        {/* Subtle Heartbeat Line */}
        <path
          d="M 110 112 H 210 L 228 84 L 246 138 L 264 96 L 278 112 H 360"
          stroke="#0F766E"
          strokeWidth="1.6"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <path
          d="M 850 108 H 930 L 946 82 L 962 132 L 978 96 L 990 108 H 1075"
          stroke="#14B8A6"
          strokeWidth="1.6"
          strokeLinecap="round"
          strokeLinejoin="round"
        />

        {/* Medical Crosses & Plus (+) Icons */}
        <path
          d="M 92 40 V 60 M 82 50 H 102"
          stroke="#0F766E"
          strokeWidth="2.5"
          strokeLinecap="round"
        />
        <path
          d="M 605 26 V 42 M 597 34 H 613"
          stroke="#14B8A6"
          strokeWidth="2"
          strokeLinecap="round"
        />
        <path
          d="M 1110 42 V 62 M 1100 52 H 1120"
          stroke="#0F766E"
          strokeWidth="2.5"
          strokeLinecap="round"
        />
        <path
          d="M 430 172 V 188 M 422 180 H 438"
          stroke="#0F766E"
          strokeWidth="2"
          strokeLinecap="round"
        />
        <path
          d="M 790 168 V 184 M 782 176 H 798"
          stroke="#14B8A6"
          strokeWidth="2"
          strokeLinecap="round"
        />

        {/* Abstract Circles & Dots */}
        <circle cx="170" cy="172" r="24" stroke="#0F766E" strokeWidth="1.2" />
        <circle cx="1040" cy="168" r="28" stroke="#14B8A6" strokeWidth="1.2" />
        <circle cx="515" cy="48" r="14" stroke="#0F766E" strokeWidth="1.2" />
        <circle cx="325" cy="48" r="3" fill="#0F766E" />
        <circle cx="710" cy="42" r="3" fill="#14B8A6" />
        <circle cx="915" cy="175" r="3.5" fill="#0F766E" />
        <circle cx="250" cy="178" r="2.5" fill="#14B8A6" />
      </svg>

      {/* 4 Statistic Cards in One Row */}
      <div className="relative z-10 mx-auto max-w-6xl px-6 sm:px-10">
        <div className="grid grid-cols-2 gap-4 sm:gap-5 lg:grid-cols-4 lg:gap-6">
          {stats.map((stat, idx) => {
            const Icon = stat.icon
            return (
              <motion.div
                key={stat.label}
                initial={{ opacity: 0, y: 14 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.3 }}
                transition={{ duration: 0.45, delay: idx * 0.06 }}
                whileHover={{ y: -5 }}
                className="group flex flex-col items-center justify-center rounded-[24px] border border-[#E2EFEC] bg-white/95 px-5 py-5 text-center shadow-[0_14px_34px_-16px_rgba(15,118,110,0.14)] backdrop-blur-sm transition-shadow duration-200 hover:border-[#14B8A6]/45 hover:shadow-[0_22px_44px_-16px_rgba(15,118,110,0.22)]"
              >
                <div className="flex h-10 w-10 items-center justify-center rounded-full bg-[#0F766E]/10 text-[#0F766E] ring-1 ring-[#14B8A6]/20 transition-transform duration-200 group-hover:scale-110">
                  <Icon className="h-4.5 w-4.5" />
                </div>

                <div className="mt-2.5 text-[28px] font-bold leading-none tracking-[-0.03em] text-[#1F2937] sm:text-[32px]">
                  <AnimatedNumber
                    target={stat.target}
                    suffix={stat.suffix}
                    decimals={stat.decimals}
                  />
                </div>

                <div className="mt-1.5 text-[12.5px] font-medium text-[#6B7280]">
                  {stat.label}
                </div>
              </motion.div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
