'use client'

import { useRef, useEffect } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

export default function ContactSection() {
  const sectionRef = useRef<HTMLElement>(null)

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger)

    const el = sectionRef.current
    if (!el) return

    const H = window.innerHeight

    // Slide the card straight up until it's fully off-screen above the viewport
    const tl = gsap.timeline()

    tl.to(el, {
      y   : -(H * 1.06),  // card fully above viewport (6 % buffer)
      ease: 'none',
    })

    const st = ScrollTrigger.create({
      trigger  : el,
      start    : 'top top',   // section fills viewport → start pinning
      end      : '+=900',     // 900 px of scroll drives the full two-phase exit
      pin      : true,
      scrub    : 1.8,         // weighted, smooth feel
      animation: tl,
    })

    return () => st.kill()
  }, [])

  return (
    <section
      ref={sectionRef}
      className="relative w-full h-[85vh] will-change-transform"
      style={{ backgroundColor: '#0a0a0a', zIndex: 2, pointerEvents: 'auto' }}
    >
      {/* ── Centre CTA ── */}
      <div className="absolute inset-0 flex flex-col items-center justify-center gap-6 px-12">
        <p
          className="text-white/30 text-[10px] tracking-[0.45em] uppercase"
          style={{ fontFamily: 'var(--font-poppins)' }}
        >
          START A PROJECT
        </p>
        <h2
          className="text-white font-black uppercase text-center leading-none tracking-tight"
          style={{
            fontFamily : 'var(--font-montserrat)',
            fontSize   : 'clamp(3.5rem, 8vw, 8rem)',
          }}
        >
          LET&apos;S CREATE<br />TOGETHER
        </h2>
        <a
          href="mailto:info@openslate.com"
          className="mt-4 border border-white/20 text-white/70 text-[10px] tracking-[0.35em] uppercase px-8 py-3
            hover:bg-white hover:text-black transition-all duration-300 cursor-pointer"
          style={{ fontFamily: 'var(--font-poppins)' }}
        >
          GET IN TOUCH
        </a>
      </div>

      {/* ── Subtle bottom line ── */}
      <div className="absolute bottom-0 left-0 right-0 h-[1px] bg-white/5" />
    </section>
  )
}
