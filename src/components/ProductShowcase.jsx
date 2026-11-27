import { motion } from 'framer-motion'
import {
  Calendar,
  CheckCircle2,
  Lock,
  Sparkles,
  TrendingUp,
  Users,
} from 'lucide-react'

export default function ProductShowcase() {
  return (
    <section
      id="solutions"
      className="relative overflow-hidden bg-gradient-to-b from-[#F8F6F2] via-[#F4F1EA] to-[#F8F6F2] py-24 sm:py-32"
    >
      <div className="mx-auto max-w-7xl px-6 sm:px-10">
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.6 }}
          className="mx-auto max-w-2xl text-center"
        >
          <span className="inline-flex rounded-full bg-[#E77C62]/14 px-3.5 py-1 text-[12px] font-medium text-[#C85C42]">
            One Workspace
          </span>
          <h2 className="mt-4 text-[32px] font-semibold tracking-[-0.03em] text-[#1F2937] sm:text-[42px]">
            Built for calm, modern clinics.
          </h2>
        </motion.div>

        {/* Laptop Mockup + 6 Floating Glass Cards */}
        <div className="relative mx-auto mt-16 max-w-5xl lg:px-14 lg:py-10">
          {/* Laptop Frame */}
          <motion.div
            initial={{ opacity: 0, y: 24, scale: 0.98 }}
            whileInView={{ opacity: 1, y: 0, scale: 1 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.7 }}
            className="relative z-10 mx-auto max-w-[780px]"
          >
            <div className="rounded-[24px] border-[6px] border-[#1F2937] bg-[#1F2937] p-1.5 shadow-[0_36px_80px_-24px_rgba(31,41,55,0.35)]">
              <div className="overflow-hidden rounded-[18px] bg-white">
                {/* Dashboard Top Bar */}
                <div className="flex items-center justify-between border-b border-[#EFECE6] bg-[#FAF9F6] px-5 py-3.5">
                  <div className="flex items-center gap-2.5">
                    <span className="h-2.5 w-2.5 rounded-full bg-[#155E52]" />
                    <span className="text-[13px] font-semibold text-[#1F2937]">
                      Clinote Workspace
                    </span>
                  </div>
                  <div className="flex items-center gap-2 text-[11px] font-medium text-[#6B7280]">
                    <span>Dr. Elena Vance</span>
                    <span className="rounded-full bg-[#155E52]/10 px-2.5 py-0.5 text-[#155E52]">
                      Clinic Active
                    </span>
                  </div>
                </div>

                {/* Dashboard Inner UI */}
                <div className="grid grid-cols-1 gap-4 p-5 sm:grid-cols-12 sm:p-6">
                  {/* Left Queue */}
                  <div className="space-y-2.5 sm:col-span-5">
                    <div className="text-[11px] font-semibold tracking-wider text-[#9CA3AF] uppercase">
                      Morning Queue
                    </div>
                    {[
                      {
                        name: 'Maya Patel',
                        time: '09:30 AM',
                        tag: 'In Room',
                        active: true,
                      },
                      {
                        name: 'Daniel Brooks',
                        time: '10:15 AM',
                        tag: 'Checked In',
                      },
                      {
                        name: 'Sofia Alvarez',
                        time: '11:00 AM',
                        tag: 'Confirmed',
                      },
                    ].map((row) => (
                      <div
                        key={row.name}
                        className={`flex items-center justify-between rounded-2xl border p-3 ${
                          row.active
                            ? 'border-[#155E52]/25 bg-[#155E52]/6'
                            : 'border-[#F1EEE8] bg-[#FAF9F6]'
                        }`}
                      >
                        <div>
                          <div className="text-[12.5px] font-semibold text-[#1F2937]">
                            {row.name}
                          </div>
                          <div className="text-[11px] text-[#6B7280]">
                            {row.time}
                          </div>
                        </div>
                        <span
                          className={`rounded-full px-2 py-0.5 text-[10px] font-medium ${
                            row.active
                              ? 'bg-[#155E52] text-white'
                              : 'bg-white text-[#4B5563]'
                          }`}
                        >
                          {row.tag}
                        </span>
                      </div>
                    ))}
                  </div>

                  {/* Right Active Chart & AI Note */}
                  <div className="space-y-3 sm:col-span-7">
                    <div className="rounded-2xl border border-[#EFECE6] bg-[#FAF9F6] p-4">
                      <div className="flex items-center justify-between">
                        <span className="text-[13px] font-semibold text-[#1F2937]">
                          Maya Patel · Follow-up
                        </span>
                        <span className="text-[11px] font-medium text-[#155E52]">
                          BP 118/74
                        </span>
                      </div>
                      <p className="mt-2.5 text-[12px] leading-relaxed text-[#4B5563]">
                        Patient reports consistent recovery and zero side
                        effects. Continue current plan; follow-up scheduled in 6
                        weeks.
                      </p>
                    </div>

                    <div className="grid grid-cols-3 gap-2.5">
                      <div className="rounded-2xl border border-[#EFECE6] bg-white p-3">
                        <div className="text-[10px] text-[#9CA3AF]">Visits</div>
                        <div className="mt-0.5 text-[16px] font-semibold text-[#1F2937]">
                          18
                        </div>
                      </div>
                      <div className="rounded-2xl border border-[#EFECE6] bg-white p-3">
                        <div className="text-[10px] text-[#9CA3AF]">
                          Notes Signed
                        </div>
                        <div className="mt-0.5 text-[16px] font-semibold text-[#155E52]">
                          100%
                        </div>
                      </div>
                      <div className="rounded-2xl border border-[#EFECE6] bg-white p-3">
                        <div className="text-[10px] text-[#9CA3AF]">Saved</div>
                        <div className="mt-0.5 text-[16px] font-semibold text-[#E77C62]">
                          2.4h
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Laptop Base */}
            <div className="mx-auto h-3 w-[94%] rounded-b-2xl bg-gradient-to-b from-[#374151] to-[#1F2937] shadow-lg" />
          </motion.div>

          {/* 6 Floating Glass Cards Around the Laptop */}
          <div className="mt-6 grid grid-cols-2 gap-3 sm:grid-cols-3 lg:mt-0 lg:block">
            {/* 1. Appointment Confirmed */}
            <motion.div
              animate={{ y: [0, -6, 0] }}
              transition={{ duration: 5.5, repeat: Infinity, ease: 'easeInOut' }}
              className="glass-card shadow-glass rounded-[20px] p-3.5 lg:absolute lg:top-0 lg:left-0 lg:z-20 lg:w-[210px]"
            >
              <div className="flex items-center gap-2.5">
                <span className="flex h-8 w-8 items-center justify-center rounded-xl bg-[#155E52] text-white">
                  <CheckCircle2 className="h-4 w-4" />
                </span>
                <div>
                  <div className="text-[12px] font-semibold text-[#1F2937]">
                    Appointment Confirmed
                  </div>
                  <div className="text-[10.5px] text-[#6B7280]">
                    10:15 AM · WhatsApp
                  </div>
                </div>
              </div>
            </motion.div>

            {/* 2. Today's Patients */}
            <motion.div
              animate={{ y: [0, 5, 0] }}
              transition={{ duration: 6, repeat: Infinity, ease: 'easeInOut', delay: 0.4 }}
              className="glass-card shadow-glass rounded-[20px] p-3.5 lg:absolute lg:top-28 lg:-left-2 lg:z-20 lg:w-[190px]"
            >
              <div className="flex items-center gap-2.5">
                <span className="flex h-8 w-8 items-center justify-center rounded-xl bg-[#E77C62]/15 text-[#E77C62]">
                  <Users className="h-4 w-4" />
                </span>
                <div>
                  <div className="text-[12px] font-semibold text-[#1F2937]">
                    Today&apos;s Patients
                  </div>
                  <div className="text-[11px] font-medium text-[#155E52]">
                    24 scheduled
                  </div>
                </div>
              </div>
            </motion.div>

            {/* 3. Revenue */}
            <motion.div
              animate={{ y: [0, -5, 0] }}
              transition={{ duration: 6.4, repeat: Infinity, ease: 'easeInOut', delay: 0.8 }}
              className="glass-card shadow-glass rounded-[20px] p-3.5 lg:absolute lg:bottom-2 lg:left-4 lg:z-20 lg:w-[195px]"
            >
              <div className="flex items-center justify-between">
                <span className="text-[11px] font-medium text-[#6B7280]">
                  Revenue
                </span>
                <TrendingUp className="h-3.5 w-3.5 text-[#155E52]" />
              </div>
              <div className="mt-1 text-[17px] font-semibold text-[#1F2937]">
                ₹1,84,200{' '}
                <span className="text-[11px] font-medium text-[#155E52]">
                  +14%
                </span>
              </div>
            </motion.div>

            {/* 4. AI Summary */}
            <motion.div
              animate={{ y: [0, 6, 0] }}
              transition={{ duration: 5.8, repeat: Infinity, ease: 'easeInOut', delay: 0.2 }}
              className="glass-card shadow-glass rounded-[20px] p-3.5 lg:absolute lg:top-2 lg:right-0 lg:z-20 lg:w-[215px]"
            >
              <div className="flex items-center gap-2">
                <Sparkles className="h-4 w-4 text-[#E77C62]" />
                <span className="text-[12px] font-semibold text-[#1F2937]">
                  AI Summary
                </span>
              </div>
              <div className="mt-1 text-[11px] text-[#6B7280]">
                SOAP note signed in 4.1s
              </div>
            </motion.div>

            {/* 5. Calendar */}
            <motion.div
              animate={{ y: [0, -5, 0] }}
              transition={{ duration: 6.2, repeat: Infinity, ease: 'easeInOut', delay: 0.6 }}
              className="glass-card shadow-glass rounded-[20px] p-3.5 lg:absolute lg:top-32 lg:-right-2 lg:z-20 lg:w-[195px]"
            >
              <div className="flex items-center gap-2.5">
                <span className="flex h-8 w-8 items-center justify-center rounded-xl bg-[#155E52]/10 text-[#155E52]">
                  <Calendar className="h-4 w-4" />
                </span>
                <div>
                  <div className="text-[12px] font-semibold text-[#1F2937]">
                    Calendar
                  </div>
                  <div className="text-[10.5px] text-[#6B7280]">
                    Zero double-bookings
                  </div>
                </div>
              </div>
            </motion.div>

            {/* 6. Secure Record */}
            <motion.div
              animate={{ y: [0, 5, 0] }}
              transition={{ duration: 5.4, repeat: Infinity, ease: 'easeInOut', delay: 1 }}
              className="glass-card shadow-glass rounded-[20px] p-3.5 lg:absolute lg:bottom-2 lg:right-4 lg:z-20 lg:w-[205px]"
            >
              <div className="flex items-center gap-2.5">
                <span className="flex h-8 w-8 items-center justify-center rounded-xl bg-[#1F2937] text-white">
                  <Lock className="h-4 w-4" />
                </span>
                <div>
                  <div className="text-[12px] font-semibold text-[#1F2937]">
                    Secure Record
                  </div>
                  <div className="text-[10.5px] text-[#155E52]">
                    HIPAA · AES-256
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  )
}
