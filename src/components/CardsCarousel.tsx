'use client'

import { useRef, useEffect } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

// Replace bgImage with your actual image paths, e.g. bgImage: '/images/card1.jpg'
const CARDS = [
  {
    id: 1,
    title: 'VISUAL\nEFFECTS',
    category: 'VFX PRODUCTION',
    bgImage: '',
    bgColor: 'linear-gradient(160deg, #0d1520 0%, #1c3a5e 45%, #0a1628 100%)',
  },
  {
    id: 2,
    title: 'MOTION\nDESIGN',
    category: 'ANIMATION',
    bgImage: '',
    bgColor: 'linear-gradient(160deg, #1a0830 0%, #341860 45%, #0e0418 100%)',
  },
  {
    id: 3,
    title: 'CGI &\n3D WORLDS',
    category: 'RENDERING',
    bgImage: '',
    bgColor: 'linear-gradient(160deg, #071a10 0%, #123d20 45%, #040e08 100%)',
  },
  {
    id: 4,
    title: 'COLOR\nGRADING',
    category: 'POST PRODUCTION',
    bgImage: '',
    bgColor: 'linear-gradient(160deg, #280d06 0%, #4e1a0a 45%, #160602 100%)',
  },
  {
    id: 5,
    title: 'COMPOSITE\n& BLEND',
    category: 'COMPOSITING',
    bgImage: '',
    bgColor: 'linear-gradient(160deg, #0a0a18 0%, #181830 45%, #060610 100%)',
  },
]

export default function CardsCarousel() {
  const sectionRef = useRef<HTMLElement>(null)
  const cardsRef   = useRef<(HTMLDivElement | null)[]>([])

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger)

    const section = sectionRef.current
    if (!section) return

    const cards = cardsRef.current.filter((c): c is HTMLDivElement => c !== null)
    if (!cards.length) return

    const W = window.innerWidth
    const cardW = cards[0].offsetWidth

    // Cards start stacked off-screen right (half card visible at right edge)
    const startX  = W * 0.5 + cardW * 0.5
    const endX    = -(W * 0.5 + cardW * 0.5)
    const arcY    = -60   // subtle upward arc — train on a slight curve
    // ── Easing: slow approach, fast departure ──
    // Phase 1 (right → centre): long duration, gentle ease-out → card decelerates into centre
    // Phase 2 (centre → left):  short duration, expo.in → whips away fast
    const p1dur   = 0.65
    const p2dur   = 0.35
    // Stagger = p1dur so next card only starts once previous REACHES centre — no centre overlap
    const stagger = p1dur

    cards.forEach((card, i) => {
      gsap.set(card, {
        xPercent : -50,
        yPercent : -50,
        x        : startX + i * 20,
        y        : i * -6,
        rotation : 3 - i * 0.5,
        scale    : 1,
        zIndex   : cards.length - i,
      })
    })

    const tl = gsap.timeline()

    cards.forEach((card, i) => {
      const t    = i * stagger
      const iX   = startX + i * 20
      const iY   = i * -6
      const iRot = 3 - i * 0.5

      // ── Phase 1: right → centre (slow, decelerating) ──
      tl.fromTo(
        card,
        { x: iX,  y: iY,   rotation: iRot, scale: 1 },
        { x: 0,   y: arcY, rotation: 0,    scale: 1,
          ease: 'sine.out', duration: p1dur },
        t,
      )

      // ── Phase 2: centre → left (fast, whip away) ──
      tl.fromTo(
        card,
        { x: 0,    y: arcY, rotation: 0,  scale: 1 },
        { x: endX, y: 0,    rotation: -3, scale: 0.95,
          ease: 'expo.in', duration: p2dur },
        t + p1dur,
      )
    })

    const totalScroll = (cards.length - 1) * stagger * 1100 + 1100

    const st = ScrollTrigger.create({
      trigger  : section,
      start    : 'top top',
      end      : `+=${totalScroll}`,
      pin      : true,
      scrub    : 1.2,
      animation: tl,
    })

    return () => st.kill()
  }, [])

  return (
    <section
      ref={sectionRef}
      className="relative w-full h-screen overflow-hidden"
      style={{ backgroundColor: '#eae6de', pointerEvents: 'auto' }}
    >
      <div className="w-full h-full relative">
        {CARDS.map((card, i) => (
          <div
            key={card.id}
            ref={(el) => { cardsRef.current[i] = el }}
            // ── No border radius, bigger card ──
            className="absolute overflow-hidden shadow-[0_30px_80px_rgba(0,0,0,0.45)] will-change-transform"
            style={{
              width            : 'clamp(340px, 30vw, 460px)',
              height           : 'clamp(480px, 72vh, 640px)',
              left             : '50%',
              top              : '50%',
              background       : card.bgImage
                ? `url(${card.bgImage}) center/cover no-repeat`
                : card.bgColor,
            }}
          >
            {/* Dark bottom gradient so text is always readable */}
            <div
              className="absolute inset-0"
              style={{
                background: 'linear-gradient(to top, rgba(0,0,0,0.80) 0%, rgba(0,0,0,0.15) 50%, transparent 100%)',
              }}
            />

            {/* Category label — top left */}
            <div className="absolute top-6 left-6">
              <span
                className="text-white/50 text-[9px] tracking-[0.35em] uppercase"
                style={{ fontFamily: 'var(--font-poppins)' }}
              >
                {card.category}
              </span>
            </div>

            {/* Card number — top right */}
            <div className="absolute top-6 right-6">
              <span
                className="text-white/25 text-[11px] font-bold tracking-widest"
                style={{ fontFamily: 'var(--font-montserrat)' }}
              >
                {String(i + 1).padStart(2, '0')}
              </span>
            </div>

            {/* Plus button — centre */}
            <button
              className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2
                w-12 h-12 rounded-full border border-white/30 bg-black/25 backdrop-blur-sm
                flex items-center justify-center text-white text-xl
                hover:bg-white hover:text-black transition-all duration-300"
            >
              +
            </button>

            {/* Title — bottom left */}
            <div className="absolute bottom-7 left-6 right-6">
              <h3
                className="text-white font-black uppercase leading-none tracking-tight"
                style={{
                  fontFamily : 'var(--font-montserrat)',
                  fontSize   : 'clamp(2rem, 3.5vw, 2.8rem)',
                  whiteSpace : 'pre-line',
                }}
              >
                {card.title}
              </h3>
            </div>
          </div>
        ))}
      </div>

      {/* Scroll hint */}
      <p
        className="absolute bottom-8 left-1/2 -translate-x-1/2 text-black/25 text-[9px] tracking-[0.45em] uppercase select-none"
        style={{ fontFamily: 'var(--font-poppins)' }}
      >
        SCROLL TO EXPLORE
      </p>
    </section>
  )
}
