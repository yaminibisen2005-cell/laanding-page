import { useEffect, useRef, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import {
  Building2,
  CalendarCheck,
  Check,
  CheckCheck,
  MessageCircle,
  Pill,
  Sparkles,
  Stethoscope,
} from 'lucide-react'

gsap.registerPlugin(ScrollTrigger)

const steps = [
  {
    id: 'clinic',
    number: '01',
    title: 'Create Clinic',
    description: 'Setup in 2 minutes.',
    preview: 'Apex Care',
    icon: Building2,
    iconBg: 'bg-[#155E52]/12 text-[#155E52]',
  },
  {
    id: 'doctors',
    number: '02',
    title: 'Invite Doctors',
    description: 'Add your medical team.',
    preview: '3 Active',
    icon: Stethoscope,
    iconBg: 'bg-[#E77C62]/15 text-[#D25E43]',
  },
  {
    id: 'appointment',
    number: '03',
    title: 'Book Appointment',
    description: 'Patients schedule online.',
    preview: '10:30 AM',
    icon: CalendarCheck,
    iconBg: 'bg-[#155E52]/12 text-[#155E52]',
  },
  {
    id: 'notes',
    number: '04',
    title: 'AI Generates Notes',
    description: 'Generated instantly.',
    preview: 'SOAP Ready',
    icon: Sparkles,
    iconBg: 'bg-[#E77C62]/15 text-[#D25E43]',
  },
  {
    id: 'prescription',
    number: '05',
    title: 'Digital Prescription',
    description: 'Send digitally.',
    preview: 'e-Rx Sent',
    icon: Pill,
    iconBg: 'bg-[#155E52]/12 text-[#155E52]',
  },
  {
    id: 'followup',
    number: '06',
    title: 'Follow-up Reminder',
    description: 'Automatic reminders.',
    preview: 'WhatsApp',
    icon: MessageCircle,
    iconBg: 'bg-[#E77C62]/15 text-[#D25E43]',
  },
]

function DashboardScreen({ activeStep }) {
  switch (activeStep) {
    case 0:
      return (
        <div className="space-y-4">
          <div className="flex items-center justify-between border-b border-[#EFECE6] pb-3.5">
            <div>
              <div className="text-[11px] font-medium text-[#6B7280]">
                Clinic Setup
              </div>
              <div className="text-[17px] font-semibold text-[#1F2937]">
                Apex Care Polyclinic
              </div>
            </div>
            <span className="rounded-full bg-[#155E52]/12 px-3 py-1 text-[11px] font-medium text-[#155E52]">
              Live Workspace
            </span>
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div className="rounded-2xl border border-[#EFECE6] bg-[#FAF9F6] p-3.5">
              <div className="text-[10.5px] text-[#9CA3AF]">Clinic Hours</div>
              <div className="mt-1 text-[13px] font-semibold text-[#1F2937]">
                9:00 AM – 7:00 PM
              </div>
            </div>
            <div className="rounded-2xl border border-[#EFECE6] bg-[#FAF9F6] p-3.5">
              <div className="text-[10.5px] text-[#9CA3AF]">Specialty</div>
              <div className="mt-1 text-[13px] font-semibold text-[#1F2937]">
                Multi-Specialty
              </div>
            </div>
          </div>

          <div className="rounded-2xl border border-[#EFECE6] bg-[#FAF9F6] p-4">
            <div className="flex items-center justify-between text-[12px]">
              <span className="font-medium text-[#1F2937]">
                Booking Portal URL
              </span>
              <span className="font-medium text-[#155E52]">
                clinote.health/apex-care
              </span>
            </div>
            <div className="mt-2.5 h-2 w-full overflow-hidden rounded-full bg-[#E5E0D5]">
              <div className="h-full w-full rounded-full bg-[#155E52]" />
            </div>
          </div>
        </div>
      )

    case 1:
      return (
        <div className="space-y-3.5">
          <div className="flex items-center justify-between border-b border-[#EFECE6] pb-3.5">
            <div>
              <div className="text-[11px] font-medium text-[#6B7280]">
                Medical Team
              </div>
              <div className="text-[17px] font-semibold text-[#1F2937]">
                Doctors Directory
              </div>
            </div>
            <span className="rounded-full bg-[#E77C62]/14 px-3 py-1 text-[11px] font-medium text-[#C85C42]">
              3 Onboarded
            </span>
          </div>

          {[
            {
              name: 'Dr. Ananya Sharma',
              dept: 'Internal Medicine',
              photo: '/images/doctor-1.jpg',
              status: 'Active',
            },
            {
              name: 'Dr. Michael Bennett',
              dept: 'Family Care',
              photo: '/images/doctor-2.jpg',
              status: 'Active',
            },
            {
              name: 'Dr. Simone Carter',
              dept: 'Pediatrics',
              photo: '/images/doctor-3.jpg',
              status: 'Active',
            },
          ].map((doc) => (
            <div
              key={doc.name}
              className="flex items-center justify-between rounded-2xl border border-[#EFECE6] bg-[#FAF9F6] p-3"
            >
              <div className="flex items-center gap-3">
                <img
                  src={doc.photo}
                  alt={doc.name}
                  className="h-10 w-10 rounded-full object-cover"
                />
                <div>
                  <div className="text-[13px] font-semibold text-[#1F2937]">
                    {doc.name}
                  </div>
                  <div className="text-[11px] text-[#6B7280]">{doc.dept}</div>
                </div>
              </div>
              <span className="rounded-full bg-[#155E52]/12 px-2.5 py-0.5 text-[10.5px] font-medium text-[#155E52]">
                {doc.status}
              </span>
            </div>
          ))}
        </div>
      )

    case 2:
      return (
        <div className="space-y-4">
          <div className="flex items-center justify-between border-b border-[#EFECE6] pb-3.5">
            <div>
              <div className="text-[11px] font-medium text-[#6B7280]">
                Appointment Calendar
              </div>
              <div className="text-[17px] font-semibold text-[#1F2937]">
                Thursday · Nov 26
              </div>
            </div>
            <span className="rounded-full bg-[#155E52] px-3 py-1 text-[11px] font-medium text-white">
              14 Booked
            </span>
          </div>

          <div className="grid grid-cols-5 gap-2 text-center">
            {[
              { d: 'Mon', n: '23' },
              { d: 'Tue', n: '24' },
              { d: 'Wed', n: '25' },
              { d: 'Thu', n: '26', active: true },
              { d: 'Fri', n: '27' },
            ].map((day) => (
              <div
                key={day.n}
                className={`rounded-xl py-2 text-[11px] ${
                  day.active
                    ? 'bg-[#155E52] font-semibold text-white'
                    : 'bg-[#FAF9F6] text-[#4B5563]'
                }`}
              >
                <div className="text-[9.5px] opacity-75">{day.d}</div>
                <div>{day.n}</div>
              </div>
            ))}
          </div>

          <div className="space-y-2">
            <div className="flex items-center justify-between rounded-2xl border border-[#155E52]/20 bg-[#155E52]/6 px-4 py-3 text-[12.5px]">
              <span className="font-semibold text-[#1F2937]">
                10:30 AM · Maya Patel
              </span>
              <span className="text-[11px] font-medium text-[#155E52]">
                Confirmed
              </span>
            </div>
            <div className="flex items-center justify-between rounded-2xl border border-[#EFECE6] bg-[#FAF9F6] px-4 py-3 text-[12.5px]">
              <span className="font-medium text-[#4B5563]">
                11:15 AM · Rohan Verma
              </span>
              <span className="text-[11px] font-medium text-[#E77C62]">
                Online Slot
              </span>
            </div>
          </div>
        </div>
      )

    case 3:
      return (
        <div className="space-y-4">
          <div className="flex items-center justify-between border-b border-[#EFECE6] pb-3.5">
            <div className="flex items-center gap-2">
              <Sparkles className="h-4 w-4 text-[#E77C62]" />
              <span className="text-[16px] font-semibold text-[#1F2937]">
                AI SOAP Note
              </span>
            </div>
            <span className="rounded-full bg-[#155E52]/12 px-2.5 py-1 text-[11px] font-medium text-[#155E52]">
              Generated in 3.8s
            </span>
          </div>

          <div className="space-y-2.5 text-[12.5px] leading-relaxed">
            <div className="rounded-2xl border border-[#EFECE6] bg-[#FAF9F6] p-3.5">
              <span className="text-[10.5px] font-semibold tracking-wider text-[#155E52] uppercase">
                Subjective
              </span>
              <p className="mt-1 text-[#374151]">
                Patient reports steady improvement in morning blood pressure
                readings (118/76 mmHg) with no dizziness.
              </p>
            </div>
            <div className="rounded-2xl border border-[#EFECE6] bg-[#FAF9F6] p-3.5">
              <span className="text-[10.5px] font-semibold tracking-wider text-[#E77C62] uppercase">
                Assessment &amp; Plan
              </span>
              <p className="mt-1 text-[#374151]">
                Well controlled. Continue current daily therapy and review in 6
                weeks.
              </p>
            </div>
          </div>
        </div>
      )

    case 4:
      return (
        <div className="space-y-4">
          <div className="flex items-center justify-between border-b border-[#EFECE6] pb-3.5">
            <div>
              <div className="text-[11px] font-medium text-[#6B7280]">
                Digital Prescription
              </div>
              <div className="text-[17px] font-semibold text-[#1F2937]">
                Rx #8492 · Maya Patel
              </div>
            </div>
            <span className="inline-flex items-center gap-1 rounded-full bg-[#155E52] px-3 py-1 text-[11px] font-medium text-white">
              <Check className="h-3 w-3" />
              Signed
            </span>
          </div>

          <div className="space-y-2.5">
            <div className="flex items-center justify-between rounded-2xl border border-[#EFECE6] bg-[#FAF9F6] p-3.5">
              <div>
                <div className="text-[13px] font-semibold text-[#1F2937]">
                  Telmisartan 40 mg
                </div>
                <div className="text-[11px] text-[#6B7280]">
                  1 tablet once daily · After breakfast
                </div>
              </div>
              <span className="text-[11px] font-medium text-[#155E52]">
                30 Days
              </span>
            </div>

            <div className="flex items-center justify-between rounded-2xl border border-[#EFECE6] bg-[#FAF9F6] p-3.5">
              <div>
                <div className="text-[13px] font-semibold text-[#1F2937]">
                  Vitamin D3 2000 IU
                </div>
                <div className="text-[11px] text-[#6B7280]">
                  1 capsule weekly · 8 weeks
                </div>
              </div>
              <span className="text-[11px] font-medium text-[#E77C62]">
                e-Sent
              </span>
            </div>
          </div>
        </div>
      )

    default:
      return (
        <div className="space-y-4">
          <div className="flex items-center justify-between border-b border-[#EFECE6] pb-3.5">
            <div className="flex items-center gap-2">
              <MessageCircle className="h-4 w-4 text-[#155E52]" />
              <span className="text-[16px] font-semibold text-[#1F2937]">
                WhatsApp Follow-up
              </span>
            </div>
            <span className="rounded-full bg-[#155E52]/12 px-2.5 py-1 text-[11px] font-medium text-[#155E52]">
              Automated
            </span>
          </div>

          <div className="space-y-3 rounded-2xl border border-[#EFECE6] bg-[#FAF9F6] p-4">
            <div className="max-w-[85%] rounded-2xl rounded-tl-sm bg-white px-4 py-2.5 text-[12.5px] leading-relaxed text-[#374151] shadow-2xs">
              Hi Maya, your 6-week follow-up with Dr. Sharma is scheduled for
              Jan 8 at 10:30 AM.
            </div>
            <div className="ml-auto flex w-fit items-center gap-1.5 rounded-2xl rounded-tr-sm bg-[#155E52] px-4 py-2.5 text-[12.5px] font-medium text-white shadow-sm">
              Thank you, confirmed!
              <CheckCheck className="h-4 w-4 text-[#E77C62]" />
            </div>
          </div>

          <div className="flex items-center justify-between text-[11.5px] text-[#6B7280]">
            <span>Delivery rate: 99.4%</span>
            <span className="font-medium text-[#155E52]">Calendar synced</span>
          </div>
        </div>
      )
  }
}

export default function HowItWorks() {
  const sectionRef = useRef(null)
  const timelineRef = useRef(null)
  const lineFillRef = useRef(null)
  const particleRef = useRef(null)
  const stepRefs = useRef([])
  const [activeStep, setActiveStep] = useState(0)

  useEffect(() => {
    const ctx = gsap.context(() => {
      if (timelineRef.current && lineFillRef.current) {
        gsap.fromTo(
          lineFillRef.current,
          { scaleY: 0 },
          {
            scaleY: 1,
            ease: 'none',
            scrollTrigger: {
              trigger: timelineRef.current,
              start: 'top 62%',
              end: 'bottom 62%',
              scrub: 0.4,
            },
          },
        )
      }

      if (timelineRef.current && particleRef.current) {
        gsap.fromTo(
          particleRef.current,
          { top: '0%' },
          {
            top: '100%',
            ease: 'none',
            scrollTrigger: {
              trigger: timelineRef.current,
              start: 'top 62%',
              end: 'bottom 62%',
              scrub: 0.4,
            },
          },
        )
      }

      stepRefs.current.forEach((el, idx) => {
        if (!el) return
        ScrollTrigger.create({
          trigger: el,
          start: 'top 56%',
          end: 'bottom 44%',
          onEnter: () => setActiveStep(idx),
          onEnterBack: () => setActiveStep(idx),
        })
      })
    }, sectionRef)

    return () => ctx.revert()
  }, [])

  const scrollToStep = (idx) => {
    setActiveStep(idx)
    const el = stepRefs.current[idx]
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'center' })
    }
  }

  return (
    <section
      ref={sectionRef}
      className="relative bg-[#F8F6F2] py-24 sm:py-32"
    >
      <div className="mx-auto max-w-7xl px-6 sm:px-10">
        {/* Large Editorial Heading */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.6 }}
          className="mx-auto max-w-2xl text-center"
        >
          <span className="inline-flex items-center gap-2 rounded-full border border-[#E5DFD3] bg-white px-4 py-1.5 text-[12px] font-medium text-[#155E52] shadow-2xs">
            <span className="h-1.5 w-1.5 rounded-full bg-[#E77C62]" />
            Clinical Workflow
          </span>
          <h2 className="mt-5 text-[36px] font-semibold tracking-[-0.03em] text-[#1F2937] sm:text-[48px]">
            From setup to follow-up, effortlessly.
          </h2>
        </motion.div>

        {/* Interactive Walkthrough Grid */}
        <div className="mt-16 grid grid-cols-1 items-start gap-12 lg:mt-20 lg:grid-cols-12 lg:gap-14">
          {/* Left Side: Animated Vertical Timeline */}
          <div ref={timelineRef} className="relative pl-10 sm:pl-12 lg:col-span-6">
            {/* Background Track Line */}
            <div
              className="absolute top-6 bottom-6 left-4 w-[2px] -translate-x-1/2 rounded-full bg-[#E5DFD3] sm:left-5"
              aria-hidden="true"
            />

            {/* GSAP Self-Drawing Active Line */}
            <div
              ref={lineFillRef}
              className="absolute top-6 bottom-6 left-4 w-[2px] -translate-x-1/2 origin-top rounded-full bg-gradient-to-b from-[#155E52] via-[#155E52] to-[#E77C62] sm:left-5"
              aria-hidden="true"
            />

            {/* Glowing Particle Moving Along the Line */}
            <div
              ref={particleRef}
              className="pointer-events-none absolute left-4 z-20 -translate-x-1/2 -translate-y-1/2 sm:left-5"
              aria-hidden="true"
            >
              <span className="block h-3.5 w-3.5 rounded-full bg-[#E77C62] shadow-[0_0_16px_4px_rgba(231,124,98,0.55)] ring-2 ring-white" />
            </div>

            <div className="space-y-6">
              {steps.map((step, idx) => {
                const Icon = step.icon
                const isDone = idx < activeStep
                const isActive = idx === activeStep

                return (
                  <div
                    key={step.id}
                    ref={(el) => {
                      stepRefs.current[idx] = el
                    }}
                    className="relative"
                  >
                    {/* Timeline Node Dot / Checkmark */}
                    <div
                      className={`absolute top-1/2 -left-10 z-10 flex h-8 w-8 -translate-y-1/2 items-center justify-center rounded-full border-2 transition-all duration-300 sm:-left-12 sm:h-9 sm:w-9 ${
                        isDone
                          ? 'border-[#155E52] bg-[#155E52] text-white'
                          : isActive
                            ? 'border-[#155E52] bg-white text-[#155E52] shadow-[0_0_22px_rgba(21,94,82,0.38)] ring-4 ring-[#155E52]/15'
                            : 'border-[#DDD7CA] bg-[#F8F6F2] text-[#9CA3AF]'
                      }`}
                    >
                      {isDone ? (
                        <Check className="h-4 w-4 stroke-[2.5]" />
                      ) : (
                        <span className="text-[11px] font-semibold">
                          {step.number}
                        </span>
                      )}
                    </div>

                    {/* Glassmorphism Step Card */}
                    <motion.button
                      type="button"
                      onClick={() => scrollToStep(idx)}
                      initial={{ opacity: 0, y: 18 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      viewport={{ once: true, amount: 0.2 }}
                      whileHover={{ y: -3 }}
                      transition={{ duration: 0.35 }}
                      className={`flex w-full items-center justify-between gap-4 rounded-[24px] border p-5 text-left backdrop-blur-xl transition-all duration-300 sm:p-6 cursor-pointer ${
                        isActive
                          ? 'scale-[1.03] border-[#155E52]/40 bg-white shadow-[0_24px_54px_-18px_rgba(21,94,82,0.22),0_0_0_1px_rgba(21,94,82,0.12)]'
                          : isDone
                            ? 'scale-100 border-[#EAE5DC] bg-white/80 opacity-90 shadow-2xs'
                            : 'scale-[0.98] border-[#EAE5DC] bg-white/60 opacity-70 hover:opacity-95'
                      }`}
                    >
                      <div className="flex items-center gap-4">
                        <div
                          className={`flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl transition-transform duration-300 ${
                            isActive ? 'scale-105' : ''
                          } ${step.iconBg}`}
                        >
                          <Icon className="h-6 w-6" />
                        </div>

                        <div>
                          <h3 className="text-[17px] font-semibold tracking-[-0.015em] text-[#1F2937]">
                            {step.title}
                          </h3>
                          <p className="mt-0.5 text-[13.5px] text-[#6B7280]">
                            {step.description}
                          </p>
                        </div>
                      </div>

                      {/* Small UI Preview Pill */}
                      <span
                        className={`hidden shrink-0 rounded-full px-3 py-1 text-[11px] font-medium sm:inline-flex ${
                          isActive
                            ? 'bg-[#155E52] text-white'
                            : 'bg-[#F3EFE8] text-[#4B5563]'
                        }`}
                      >
                        {step.preview}
                      </span>
                    </motion.button>
                  </div>
                )
              })}
            </div>
          </div>

          {/* Right Side: Sticky Floating Clinic Dashboard */}
          <div className="lg:sticky lg:top-28 lg:col-span-6">
            <motion.div
              animate={{ y: [0, -6, 0] }}
              transition={{ duration: 6.5, repeat: Infinity, ease: 'easeInOut' }}
              className="rounded-[28px] border border-white bg-white/90 p-6 shadow-[0_32px_72px_-22px_rgba(31,41,55,0.16)] backdrop-blur-xl sm:p-8"
            >
              {/* Dashboard Window Header */}
              <div className="mb-6 flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <span className="h-2.5 w-2.5 rounded-full bg-[#155E52]" />
                  <span className="h-2.5 w-2.5 rounded-full bg-[#E77C62]" />
                  <span className="h-2.5 w-2.5 rounded-full bg-[#D1CDC4]" />
                </div>

                <span className="rounded-full bg-[#F8F6F2] px-3 py-1 text-[11px] font-medium text-[#6B7280]">
                  Step {steps[activeStep].number} / 06
                </span>
              </div>

              {/* Morphing Screen Content */}
              <div className="min-h-[270px]">
                <AnimatePresence mode="wait">
                  <motion.div
                    key={activeStep}
                    initial={{ opacity: 0, y: 12, scale: 0.98 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    exit={{ opacity: 0, y: -10, scale: 0.98 }}
                    transition={{ duration: 0.28, ease: [0.16, 1, 0.3, 1] }}
                  >
                    <DashboardScreen activeStep={activeStep} />
                  </motion.div>
                </AnimatePresence>
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  )
}
