import { motion } from 'framer-motion'
import {
  Activity,
  CalendarClock,
  Check,
  CheckCheck,
  FileText,
  FolderHeart,
  MessageCircle,
  Pill,
  Sparkles,
  TrendingUp,
} from 'lucide-react'

const cardMotion = {
  initial: { opacity: 0, y: 22 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, amount: 0.18 },
  whileHover: { y: -6, scale: 1.03 },
  transition: { duration: 0.45, ease: [0.22, 1, 0.36, 1] },
}

const weekDays = [
  { label: 'M', num: '23' },
  { label: 'T', num: '24' },
  { label: 'W', num: '25' },
  { label: 'T', num: '26', active: true },
  { label: 'F', num: '27' },
]

export default function Features() {
  return (
    <section id="features" className="bg-[#F8F6F2] py-24 sm:py-28">
      <div className="mx-auto max-w-7xl px-6 sm:px-10">
        {/* Top Header */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.6 }}
          className="mx-auto max-w-2xl text-center"
        >
          <span className="inline-flex items-center gap-2 rounded-full border border-[#E5DFD3] bg-white px-4 py-1.5 text-[12px] font-medium text-[#155E52] shadow-2xs">
            <span className="h-1.5 w-1.5 rounded-full bg-[#E77C62]" />
            Core Platform
          </span>
          <h2 className="mt-5 text-[34px] font-semibold tracking-[-0.03em] text-[#1F2937] sm:text-[44px]">
            Built for Modern Clinics
          </h2>
          <p className="mt-3 text-[16px] text-[#6B7280] sm:text-[17px]">
            Thoughtful clinical tools crafted to eliminate daily busywork.
          </p>
        </motion.div>

        {/* Bento Grid */}
        <div className="mt-16 grid grid-cols-1 gap-6 md:grid-cols-6 lg:grid-cols-12">
          {/* 1. Smart Scheduling (Large Card) */}
          <motion.div
            {...cardMotion}
            className="group shadow-soft flex flex-col justify-between rounded-[28px] border border-[#E7E2D8] bg-white p-8 transition-shadow duration-300 hover:shadow-[0_28px_60px_-20px_rgba(21,94,82,0.18)] md:col-span-6 lg:col-span-7"
          >
            <div>
              <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-[#155E52]/10 text-[#155E52] transition-transform duration-300 group-hover:scale-110 group-hover:-rotate-3">
                <CalendarClock className="h-7 w-7" />
              </div>
              <h3 className="mt-6 text-[21px] font-semibold tracking-[-0.02em] text-[#1F2937]">
                Smart Scheduling
              </h3>
              <p className="mt-1.5 text-[14.5px] text-[#6B7280]">
                Effortless daily calendars with zero overlapping appointments.
              </p>
            </div>

            {/* Mini Calendar + Appointment Badges */}
            <div className="mt-8 grid grid-cols-1 gap-4 rounded-2xl border border-[#EFECE6] bg-[#FAF9F6] p-4 sm:grid-cols-12 sm:items-center">
              <div className="grid grid-cols-5 gap-1.5 sm:col-span-5">
                {weekDays.map((d) => (
                  <div
                    key={d.num}
                    className={`rounded-xl py-2 text-center text-[11px] ${
                      d.active
                        ? 'bg-[#155E52] font-semibold text-white shadow-sm'
                        : 'bg-white text-[#4B5563]'
                    }`}
                  >
                    <div className="text-[9px] opacity-70">{d.label}</div>
                    <div className="mt-0.5">{d.num}</div>
                  </div>
                ))}
              </div>

              <div className="space-y-2 sm:col-span-7">
                <div className="flex items-center justify-between rounded-xl bg-white px-3.5 py-2.5 text-[12px] shadow-2xs">
                  <span className="font-medium text-[#1F2937]">
                    09:30 · Maya Patel
                  </span>
                  <span className="rounded-full bg-[#155E52]/12 px-2.5 py-0.5 text-[10.5px] font-medium text-[#155E52]">
                    Confirmed
                  </span>
                </div>
                <div className="flex items-center justify-between rounded-xl bg-white px-3.5 py-2.5 text-[12px] shadow-2xs">
                  <span className="font-medium text-[#1F2937]">
                    10:15 · Daniel Brooks
                  </span>
                  <span className="rounded-full bg-[#E77C62]/15 px-2.5 py-0.5 text-[10.5px] font-medium text-[#C85C42]">
                    In Room
                  </span>
                </div>
              </div>
            </div>
          </motion.div>

          {/* 2. AI Medical Notes */}
          <motion.div
            {...cardMotion}
            transition={{ ...cardMotion.transition, delay: 0.05 }}
            className="group shadow-soft flex flex-col justify-between rounded-[28px] border border-[#E7E2D8] bg-white p-8 transition-shadow duration-300 hover:shadow-[0_28px_60px_-20px_rgba(231,124,98,0.18)] md:col-span-6 lg:col-span-5"
          >
            <div>
              <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-[#E77C62]/14 text-[#E77C62] transition-transform duration-300 group-hover:scale-110 group-hover:rotate-3">
                <FileText className="h-7 w-7" />
              </div>
              <h3 className="mt-6 text-[21px] font-semibold tracking-[-0.02em] text-[#1F2937]">
                AI Medical Notes
              </h3>
              <p className="mt-1.5 text-[14.5px] text-[#6B7280]">
                Structured SOAP summaries drafted automatically after each visit.
              </p>
            </div>

            {/* Mini SOAP Note + AI Sparkle */}
            <div className="mt-8 rounded-2xl border border-[#EFECE6] bg-[#FAF9F6] p-4">
              <div className="flex items-center justify-between">
                <span className="inline-flex items-center gap-1.5 rounded-full bg-[#E77C62]/15 px-2.5 py-1 text-[11px] font-medium text-[#C85C42]">
                  <Sparkles className="h-3 w-3" />
                  AI Drafted
                </span>
                <span className="text-[11px] font-medium text-[#155E52]">
                  SOAP · Ready
                </span>
              </div>
              <div className="mt-3 space-y-1.5 text-[12px] text-[#4B5563]">
                <p>
                  <span className="font-semibold text-[#1F2937]">S:</span>{' '}
                  Symptoms resolved; sleeping well.
                </p>
                <p>
                  <span className="font-semibold text-[#1F2937]">P:</span>{' '}
                  Continue current dose; 6-week review.
                </p>
              </div>
            </div>
          </motion.div>

          {/* 3. Patient Records */}
          <motion.div
            {...cardMotion}
            transition={{ ...cardMotion.transition, delay: 0.08 }}
            className="group shadow-soft flex flex-col justify-between rounded-[28px] border border-[#E7E2D8] bg-white p-8 transition-shadow duration-300 hover:shadow-[0_28px_60px_-20px_rgba(21,94,82,0.16)] md:col-span-3 lg:col-span-4"
          >
            <div>
              <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-[#155E52]/10 text-[#155E52] transition-transform duration-300 group-hover:scale-110 group-hover:-rotate-3">
                <FolderHeart className="h-7 w-7" />
              </div>
              <h3 className="mt-6 text-[20px] font-semibold tracking-[-0.02em] text-[#1F2937]">
                Patient Records
              </h3>
              <p className="mt-1.5 text-[14.5px] text-[#6B7280]">
                Vitals, history, and labs organized in one clean profile.
              </p>
            </div>

            {/* Patient Profile Preview (BP, Heart Rate, Age) */}
            <div className="mt-8 rounded-2xl border border-[#EFECE6] bg-[#FAF9F6] p-4">
              <div className="flex items-center justify-between">
                <span className="text-[13px] font-semibold text-[#1F2937]">
                  Maya Patel
                </span>
                <span className="text-[11px] text-[#6B7280]">Age 34</span>
              </div>
              <div className="mt-3 grid grid-cols-3 gap-2 text-center">
                <div className="rounded-xl bg-white py-2">
                  <div className="text-[9.5px] text-[#9CA3AF]">BP</div>
                  <div className="text-[12px] font-semibold text-[#1F2937]">
                    118/74
                  </div>
                </div>
                <div className="rounded-xl bg-white py-2">
                  <div className="text-[9.5px] text-[#9CA3AF]">Heart Rate</div>
                  <div className="flex items-center justify-center gap-1 text-[12px] font-semibold text-[#E77C62]">
                    <Activity className="h-3 w-3" />
                    68
                  </div>
                </div>
                <div className="rounded-xl bg-white py-2">
                  <div className="text-[9.5px] text-[#9CA3AF]">Age</div>
                  <div className="text-[12px] font-semibold text-[#155E52]">
                    34 yrs
                  </div>
                </div>
              </div>
            </div>
          </motion.div>

          {/* 4. Digital Prescriptions */}
          <motion.div
            {...cardMotion}
            transition={{ ...cardMotion.transition, delay: 0.12 }}
            className="group shadow-soft flex flex-col justify-between rounded-[28px] border border-[#E7E2D8] bg-white p-8 transition-shadow duration-300 hover:shadow-[0_28px_60px_-20px_rgba(231,124,98,0.16)] md:col-span-3 lg:col-span-4"
          >
            <div>
              <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-[#E77C62]/14 text-[#E77C62] transition-transform duration-300 group-hover:scale-110 group-hover:rotate-3">
                <Pill className="h-7 w-7" />
              </div>
              <h3 className="mt-6 text-[20px] font-semibold tracking-[-0.02em] text-[#1F2937]">
                Digital Prescriptions
              </h3>
              <p className="mt-1.5 text-[14.5px] text-[#6B7280]">
                Approve and send error-free e-prescriptions in one click.
              </p>
            </div>

            {/* Prescription Preview */}
            <div className="mt-8 rounded-2xl border border-[#EFECE6] bg-[#FAF9F6] p-4">
              <div className="flex items-center justify-between">
                <span className="text-[12.5px] font-semibold text-[#1F2937]">
                  Lisinopril 10 mg
                </span>
                <span className="inline-flex items-center gap-1 rounded-full bg-[#155E52] px-2.5 py-0.5 text-[10px] font-medium text-white">
                  <Check className="h-2.5 w-2.5" />
                  Signed
                </span>
              </div>
              <div className="mt-2 flex items-center justify-between text-[11.5px] text-[#6B7280]">
                <span>1 tablet daily · 30 days</span>
                <span className="font-medium text-[#E77C62]">Sent</span>
              </div>
            </div>
          </motion.div>

          {/* 5. WhatsApp Reminders */}
          <motion.div
            {...cardMotion}
            transition={{ ...cardMotion.transition, delay: 0.16 }}
            className="group shadow-soft flex flex-col justify-between rounded-[28px] border border-[#E7E2D8] bg-white p-8 transition-shadow duration-300 hover:shadow-[0_28px_60px_-20px_rgba(21,94,82,0.16)] md:col-span-6 lg:col-span-4"
          >
            <div>
              <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-[#155E52]/10 text-[#155E52] transition-transform duration-300 group-hover:scale-110 group-hover:-rotate-3">
                <MessageCircle className="h-7 w-7" />
              </div>
              <h3 className="mt-6 text-[20px] font-semibold tracking-[-0.02em] text-[#1F2937]">
                WhatsApp Reminders
              </h3>
              <p className="mt-1.5 text-[14.5px] text-[#6B7280]">
                Reduce no-shows with automated patient chat confirmations.
              </p>
            </div>

            {/* Chat Bubble UI */}
            <div className="mt-8 space-y-2 rounded-2xl border border-[#EFECE6] bg-[#FAF9F6] p-4">
              <div className="max-w-[85%] rounded-2xl rounded-tl-sm bg-white px-3.5 py-2 text-[11.5px] text-[#374151] shadow-2xs">
                Hi Maya, reminder for tomorrow at 10:15 AM.
              </div>
              <div className="ml-auto flex w-fit items-center gap-1 rounded-2xl rounded-tr-sm bg-[#155E52] px-3.5 py-2 text-[11.5px] font-medium text-white">
                Confirmed!
                <CheckCheck className="h-3.5 w-3.5 text-[#E77C62]" />
              </div>
            </div>
          </motion.div>

          {/* 6. Analytics (Full-Width Card) */}
          <motion.div
            {...cardMotion}
            transition={{ ...cardMotion.transition, delay: 0.2 }}
            className="group shadow-soft grid grid-cols-1 items-center gap-8 rounded-[28px] border border-[#E7E2D8] bg-white p-8 transition-shadow duration-300 hover:shadow-[0_28px_60px_-20px_rgba(21,94,82,0.16)] md:col-span-6 lg:col-span-12 lg:grid-cols-12 lg:p-10"
          >
            {/* Left Info + KPIs */}
            <div className="lg:col-span-5">
              <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-[#155E52]/10 text-[#155E52] transition-transform duration-300 group-hover:scale-110 group-hover:rotate-3">
                <TrendingUp className="h-7 w-7" />
              </div>
              <h3 className="mt-6 text-[22px] font-semibold tracking-[-0.02em] text-[#1F2937]">
                Analytics
              </h3>
              <p className="mt-1.5 text-[14.5px] text-[#6B7280]">
                Clear weekly visibility into clinic revenue and patient growth.
              </p>

              {/* Weekly Statistics + Revenue + Patient Growth */}
              <div className="mt-7 grid grid-cols-3 gap-3">
                <div className="rounded-2xl border border-[#EFECE6] bg-[#FAF9F6] p-3.5">
                  <div className="text-[10.5px] text-[#6B7280]">Weekly</div>
                  <div className="mt-1 text-[17px] font-semibold text-[#1F2937]">
                    142 visits
                  </div>
                </div>
                <div className="rounded-2xl border border-[#EFECE6] bg-[#FAF9F6] p-3.5">
                  <div className="text-[10.5px] text-[#6B7280]">Revenue</div>
                  <div className="mt-1 text-[17px] font-semibold text-[#155E52]">
                    ₹2.48L
                  </div>
                </div>
                <div className="rounded-2xl border border-[#EFECE6] bg-[#FAF9F6] p-3.5">
                  <div className="text-[10.5px] text-[#6B7280]">Growth</div>
                  <div className="mt-1 text-[17px] font-semibold text-[#E77C62]">
                    +32%
                  </div>
                </div>
              </div>
            </div>

            {/* Right Smooth Line Graph */}
            <div className="rounded-2xl border border-[#EFECE6] bg-[#FAF9F6] p-5 sm:p-6 lg:col-span-7">
              <div className="flex items-center justify-between">
                <span className="text-[12.5px] font-semibold text-[#1F2937]">
                  Weekly Patient &amp; Revenue Trend
                </span>
                <span className="rounded-full bg-[#155E52]/10 px-2.5 py-0.5 text-[11px] font-medium text-[#155E52]">
                  +18.4% vs last week
                </span>
              </div>

              <div className="mt-4 h-40 w-full">
                <svg
                  viewBox="0 0 520 150"
                  className="h-full w-full overflow-visible"
                  aria-label="Weekly analytics line chart"
                >
                  <defs>
                    <linearGradient id="bentoLineFill" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="0%" stopColor="#155E52" stopOpacity="0.22" />
                      <stop offset="100%" stopColor="#155E52" stopOpacity="0" />
                    </linearGradient>
                  </defs>

                  {/* Subtle horizontal guide lines */}
                  <line x1="0" y1="30" x2="520" y2="30" stroke="#E8E3D9" strokeDasharray="4 4" />
                  <line x1="0" y1="75" x2="520" y2="75" stroke="#E8E3D9" strokeDasharray="4 4" />
                  <line x1="0" y1="120" x2="520" y2="120" stroke="#E8E3D9" strokeDasharray="4 4" />

                  {/* Area Fill */}
                  <path
                    d="M 10 112 C 80 104, 110 86, 175 82 C 240 78, 280 50, 345 54 C 410 58, 455 24, 510 18 L 510 135 L 10 135 Z"
                    fill="url(#bentoLineFill)"
                  />

                  {/* Smooth Line */}
                  <path
                    d="M 10 112 C 80 104, 110 86, 175 82 C 240 78, 280 50, 345 54 C 410 58, 455 24, 510 18"
                    fill="none"
                    stroke="#155E52"
                    strokeWidth="3"
                    strokeLinecap="round"
                  />

                  {/* Data Dots */}
                  {[
                    { cx: 10, cy: 112 },
                    { cx: 175, cy: 82 },
                    { cx: 345, cy: 54 },
                    { cx: 510, cy: 18, accent: true },
                  ].map((pt, i) => (
                    <circle
                      key={i}
                      cx={pt.cx}
                      cy={pt.cy}
                      r={pt.accent ? 6 : 4.5}
                      fill={pt.accent ? '#E77C62' : '#FFFFFF'}
                      stroke={pt.accent ? '#FFFFFF' : '#155E52'}
                      strokeWidth="2.5"
                    />
                  ))}
                </svg>
              </div>

              <div className="mt-2 flex justify-between text-[11px] font-medium text-[#9CA3AF]">
                <span>Mon</span>
                <span>Tue</span>
                <span>Wed</span>
                <span>Thu</span>
                <span>Fri</span>
                <span>Sat</span>
                <span>Sun</span>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
