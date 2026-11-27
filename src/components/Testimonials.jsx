import { useRef } from 'react'
import { motion } from 'framer-motion'
import { BadgeCheck, ChevronLeft, ChevronRight, Star } from 'lucide-react'
import { Swiper, SwiperSlide } from 'swiper/react'
import {
  Autoplay,
  EffectCoverflow,
  Navigation,
  Pagination,
} from 'swiper/modules'

import 'swiper/css'
import 'swiper/css/effect-coverflow'
import 'swiper/css/navigation'
import 'swiper/css/pagination'

const testimonials = [
  {
    name: 'Dr. Ananya Sharma',
    specialization: 'Internal Medicine',
    clinic: 'Clearview Medical Group',
    photo: '/images/doctor-1.jpg',
    quote:
      'Clinote cut my evening charting in half—structured SOAP notes are ready before the patient steps out.',
  },
  {
    name: 'Dr. Michael Bennett',
    specialization: 'Family Physician',
    clinic: 'Oakridge Health Clinic',
    photo: '/images/doctor-2.jpg',
    quote:
      'Appointments, patient history, and AI summaries feel calm, fast, and thoughtfully organized every day.',
  },
  {
    name: 'Dr. Simone Carter',
    specialization: 'Pediatrician',
    clinic: 'Harborview Children’s Care',
    photo: '/images/doctor-3.jpg',
    quote:
      'WhatsApp reminders alone reduced our missed clinic visits by nearly half within the very first month.',
  },
  {
    name: 'Dr. Sarah Wilson',
    specialization: 'Cardiologist',
    clinic: 'Apollo Clinic',
    photo: '/images/doctor-1.jpg',
    quote:
      'Clinote has completely transformed how we manage appointments and patient records across our practice.',
  },
  {
    name: 'Dr. Rohan Deshmukh',
    specialization: 'Orthopedic Surgeon',
    clinic: 'Sahyadri Care Center',
    photo: '/images/doctor-2.jpg',
    quote:
      'Digital prescriptions and instant visit summaries save our entire clinical team over eight hours every week.',
  },
  {
    name: 'Dr. Meera Kulkarni',
    specialization: 'Dermatologist',
    clinic: 'Aster Skin & Wellness',
    photo: '/images/doctor-3.jpg',
    quote:
      'Smart scheduling eliminated double-bookings completely and gave our front desk calm predictability.',
  },
]

export default function Testimonials() {
  const prevRef = useRef(null)
  const nextRef = useRef(null)
  const paginationRef = useRef(null)

  return (
    <section className="relative overflow-hidden bg-[#F8F6F2] py-24 sm:py-32">
      {/* Very Subtle Architectural Grid */}
      <div
        className="pointer-events-none absolute inset-0"
        style={{
          backgroundImage:
            'linear-gradient(to right, rgba(21, 94, 82, 0.04) 1px, transparent 1px), linear-gradient(to bottom, rgba(21, 94, 82, 0.04) 1px, transparent 1px)',
          backgroundSize: '44px 44px',
        }}
        aria-hidden="true"
      />

      {/* Soft Blurred Gradient Blobs */}
      <div
        className="pointer-events-none absolute -top-20 left-1/4 h-80 w-80 rounded-full bg-[#155E52]/10 blur-3xl"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute -bottom-24 right-1/5 h-96 w-96 rounded-full bg-[#E77C62]/12 blur-3xl"
        aria-hidden="true"
      />

      {/* Subtle Floating Decorative Circles */}
      <motion.div
        animate={{ y: [0, -14, 0] }}
        transition={{ duration: 7, repeat: Infinity, ease: 'easeInOut' }}
        className="pointer-events-none absolute top-24 left-12 hidden h-10 w-10 rounded-full border border-[#155E52]/15 bg-white/40 backdrop-blur-xs lg:block"
        aria-hidden="true"
      />
      <motion.div
        animate={{ y: [0, 14, 0] }}
        transition={{ duration: 8, repeat: Infinity, ease: 'easeInOut', delay: 1 }}
        className="pointer-events-none absolute right-16 bottom-28 hidden h-14 w-14 rounded-full border border-[#E77C62]/20 bg-white/40 backdrop-blur-xs lg:block"
        aria-hidden="true"
      />

      <div className="relative z-10 mx-auto max-w-7xl px-6 sm:px-10">
        {/* Heading */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.6 }}
          className="mx-auto max-w-xl text-center"
        >
          <span className="inline-flex items-center gap-2 rounded-full border border-[#E5DFD3] bg-white/85 px-3.5 py-1 text-[12px] font-medium text-[#155E52] backdrop-blur-sm">
            <span className="h-1.5 w-1.5 rounded-full bg-[#E77C62]" />
            Testimonials
          </span>
          <h2 className="mt-4 text-[32px] font-semibold tracking-[-0.03em] text-[#1F2937] sm:text-[42px]">
            Loved by practicing doctors.
          </h2>
        </motion.div>

        {/* 3D Coverflow Carousel */}
        <div className="relative mt-10">
          <Swiper
            modules={[EffectCoverflow, Autoplay, Navigation, Pagination]}
            effect="coverflow"
            grabCursor={true}
            centeredSlides={true}
            slidesPerView="auto"
            loop={true}
            speed={750}
            autoplay={{
              delay: 4500,
              disableOnInteraction: false,
              pauseOnMouseEnter: true,
            }}
            coverflowEffect={{
              rotate: 8,
              stretch: -22,
              depth: 130,
              modifier: 1,
              slideShadows: false,
            }}
            navigation={{
              prevEl: prevRef.current,
              nextEl: nextRef.current,
            }}
            pagination={{
              el: paginationRef.current,
              clickable: true,
            }}
            onBeforeInit={(swiper) => {
              swiper.params.navigation.prevEl = prevRef.current
              swiper.params.navigation.nextEl = nextRef.current
              swiper.params.pagination.el = paginationRef.current
            }}
            className="testimonial-coverflow w-full"
          >
            {testimonials.map((item) => (
              <SwiperSlide key={item.name}>
                <article className="coverflow-card rounded-[28px] border bg-white/88 p-7 backdrop-blur-xl sm:p-8">
                  {/* Top Row: Doctor Photo + Identity + Verified Badge */}
                  <div className="flex items-start justify-between gap-3">
                    <div className="flex items-center gap-3.5">
                      <img
                        src={item.photo}
                        alt={item.name}
                        className="h-14 w-14 shrink-0 rounded-full border-2 border-white object-cover shadow-sm"
                        loading="lazy"
                      />
                      <div>
                        <h3 className="text-[15.5px] font-semibold tracking-[-0.01em] text-[#1F2937]">
                          {item.name}
                        </h3>
                        <p className="mt-0.5 text-[12.5px] font-medium text-[#6B7280]">
                          {item.specialization} • {item.clinic}
                        </p>
                      </div>
                    </div>

                    <span className="inline-flex shrink-0 items-center gap-1 rounded-full bg-[#155E52]/10 px-2.5 py-1 text-[10.5px] font-medium text-[#155E52]">
                      <BadgeCheck className="h-3.5 w-3.5" />
                      Verified
                    </span>
                  </div>

                  {/* 5-Star Rating */}
                  <div className="mt-5 flex items-center gap-1 text-[#F59E0B]">
                    {[...Array(5)].map((_, idx) => (
                      <Star
                        key={idx}
                        className="h-4 w-4 fill-[#F59E0B] text-[#F59E0B]"
                      />
                    ))}
                  </div>

                  {/* 2–3 Line Testimonial */}
                  <p className="mt-4 text-[15px] leading-[1.65] text-[#374151]">
                    “{item.quote}”
                  </p>
                </article>
              </SwiperSlide>
            ))}
          </Swiper>

          {/* Controls: Arrows & Pagination Dots */}
          <div className="mt-4 flex items-center justify-center gap-5">
            <button
              ref={prevRef}
              type="button"
              aria-label="Previous testimonial"
              className="flex h-10 w-10 items-center justify-center rounded-full border border-[#E5DFD3] bg-white/90 text-[#1F2937] shadow-sm backdrop-blur-md transition-all hover:scale-105 hover:border-[#155E52]/40 hover:text-[#155E52] cursor-pointer"
            >
              <ChevronLeft className="h-4.5 w-4.5" />
            </button>

            <div ref={paginationRef} className="testimonial-pagination" />

            <button
              ref={nextRef}
              type="button"
              aria-label="Next testimonial"
              className="flex h-10 w-10 items-center justify-center rounded-full border border-[#E5DFD3] bg-white/90 text-[#1F2937] shadow-sm backdrop-blur-md transition-all hover:scale-105 hover:border-[#155E52]/40 hover:text-[#155E52] cursor-pointer"
            >
              <ChevronRight className="h-4.5 w-4.5" />
            </button>
          </div>
        </div>
      </div>
    </section>
  )
}
