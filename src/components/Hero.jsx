import { useRef } from 'react'
import { motion } from 'framer-motion'
import { ArrowRight, Calendar, ChevronLeft, ChevronRight } from 'lucide-react'
import { Swiper, SwiperSlide } from 'swiper/react'
import { Autoplay, EffectFade, Navigation, Pagination } from 'swiper/modules'

import 'swiper/css'
import 'swiper/css/effect-fade'
import 'swiper/css/navigation'
import 'swiper/css/pagination'

const heroSlides = [
  {
    src: '/images/hero-slide-1.jpg',
    alt: 'Doctor consulting warmly with a patient in a bright modern clinic room',
  },
  {
    src: '/images/hero-slide-2.jpg',
    alt: 'Sunlit clinic consultation desk with laptop, stethoscope, and medical chart',
  },
  {
    src: '/images/hero-slide-3.jpg',
    alt: 'Physician speaking with a patient in a bright clinical consultation room',
  },
]

export default function Hero({ onOpenModal }) {
  const prevRef = useRef(null)
  const nextRef = useRef(null)
  const paginationRef = useRef(null)

  return (
    <section className="relative flex h-screen min-h-[680px] w-full items-center overflow-hidden bg-[#161E1C]">
      {/* Full-Bleed Background Swiper Carousel */}
      <div className="absolute inset-0 z-0 h-full w-full">
        <Swiper
          modules={[EffectFade, Autoplay, Navigation, Pagination]}
          effect="fade"
          fadeEffect={{ crossFade: true }}
          speed={1100}
          loop={true}
          autoplay={{
            delay: 5000,
            disableOnInteraction: false,
            pauseOnMouseEnter: true,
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
          className="hero-bg-swiper h-full w-full"
        >
          {heroSlides.map((slide, idx) => (
            <SwiperSlide key={slide.src} className="h-full w-full">
              <img
                src={slide.src}
                alt={slide.alt}
                className="h-full w-full object-cover object-center"
                loading={idx === 0 ? 'eager' : 'lazy'}
              />
            </SwiperSlide>
          ))}
        </Swiper>
      </div>

      {/* Premium Dark Gradient Overlays for Readability & Depth */}
      <div
        className="pointer-events-none absolute inset-0 z-10"
        style={{
          background:
            'linear-gradient(96deg, rgba(16, 24, 22, 0.80) 0%, rgba(16, 24, 22, 0.56) 40%, rgba(16, 24, 22, 0.22) 72%, rgba(16, 24, 22, 0.12) 100%)',
        }}
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute inset-x-0 top-0 z-10 h-32 bg-gradient-to-b from-[#101816]/50 to-transparent"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute inset-x-0 bottom-0 z-10 h-32 bg-gradient-to-t from-[#101816]/45 to-transparent"
        aria-hidden="true"
      />

      {/* Fixed Left-Aligned Minimal Hero Content */}
      <div className="pointer-events-none relative z-20 mx-auto w-full max-w-7xl px-6 pt-14 sm:px-10">
        <motion.div
          initial={{ opacity: 0, y: 22 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
          className="pointer-events-auto max-w-[600px]"
        >
          {/* Badge */}
          <div className="inline-flex items-center gap-2 rounded-full border border-white/25 bg-white/12 px-3.5 py-1.5 text-[12px] font-medium text-white backdrop-blur-md">
            <span className="h-1.5 w-1.5 rounded-full bg-[#E77C62]" />
            AI Platform for Modern Clinics
          </div>

          {/* Headline */}
          <h1 className="mt-6 text-[44px] font-semibold leading-[1.05] tracking-[-0.035em] text-white sm:text-[58px] lg:text-[64px]">
            Manage Your Clinic,
            <br />
            Effortlessly.
          </h1>

          {/* Description */}
          <p className="mt-5 text-[17px] leading-[1.6] text-white/85 sm:text-[19px]">
            Appointments, AI Notes &amp; Patient Records.
          </p>

          {/* Buttons */}
          <div className="mt-9 flex flex-wrap items-center gap-4">
            <motion.button
              type="button"
              whileHover={{ scale: 1.03 }}
              whileTap={{ scale: 0.98 }}
              onClick={() => onOpenModal('signup')}
              className="group inline-flex items-center justify-center gap-2 rounded-2xl bg-[#155E52] px-7 py-4 text-[15px] font-medium text-white shadow-[0_14px_30px_-8px_rgba(21,94,82,0.55)] transition-colors hover:bg-[#114D43] cursor-pointer"
            >
              Start Free
              <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5" />
            </motion.button>

            <motion.button
              type="button"
              whileHover={{ scale: 1.03 }}
              whileTap={{ scale: 0.98 }}
              onClick={() => onOpenModal('demo')}
              className="inline-flex items-center justify-center gap-2.5 rounded-2xl border border-white/30 bg-white/12 px-7 py-4 text-[15px] font-medium text-white backdrop-blur-md transition-colors hover:border-white/55 hover:bg-white/20 cursor-pointer"
            >
              <Calendar className="h-4 w-4 text-[#E77C62]" />
              Book Demo
            </motion.button>
          </div>
        </motion.div>
      </div>

      {/* Bottom Controls: Minimal Pagination Dots + Frosted Navigation Arrows */}
      <div className="pointer-events-none absolute inset-x-0 bottom-8 z-30 mx-auto flex max-w-7xl items-center justify-between px-6 sm:px-10">
        <div className="hidden w-24 sm:block" aria-hidden="true" />

        <div
          ref={paginationRef}
          className="hero-overlay-pagination pointer-events-auto"
        />

        <div className="pointer-events-auto flex items-center gap-2.5">
          <button
            ref={prevRef}
            type="button"
            aria-label="Previous background slide"
            className="flex h-10 w-10 items-center justify-center rounded-full border border-white/25 bg-white/12 text-white backdrop-blur-md transition-all duration-200 hover:scale-105 hover:bg-white/25 cursor-pointer"
          >
            <ChevronLeft className="h-4.5 w-4.5" />
          </button>
          <button
            ref={nextRef}
            type="button"
            aria-label="Next background slide"
            className="flex h-10 w-10 items-center justify-center rounded-full border border-white/25 bg-white/12 text-white backdrop-blur-md transition-all duration-200 hover:scale-105 hover:bg-white/25 cursor-pointer"
          >
            <ChevronRight className="h-4.5 w-4.5" />
          </button>
        </div>
      </div>
    </section>
  )
}
