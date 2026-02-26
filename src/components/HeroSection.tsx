'use client'

import { useState, useEffect } from 'react'
import Image from 'next/image'
import SlideMenu from './SlideMenu'

const TAGLINES = [
  'WE CRAFT\nVISUAL WORLDS',
  'BEYOND\nTHE FRAME',
  'MOTION\nWITHOUT LIMITS',
  'WHERE IMAGINATION\nMEETS REALITY',
  'STORIES TOLD\nIN LIGHT',
]

const NAV_ITEMS = ['work', 'services', 'about', 'contact']
const VIDEOS = ['/vid5.mp4', '/vid2.mp4', '/VP_crop.mp4']

function Logo() {
  return (
    <div
      className="flex items-center gap-2.5"
      style={{ fontFamily: 'var(--font-montserrat)' }}
    >
      <Image
        src="/main_logo_w.png"
        alt="Openslate"
        width={42}
        height={42}
        className="object-contain"
      />
      <span className="text-white text-[14px] font-bold tracking-[0.4em] uppercase">
        OPENSLATE
      </span>
    </div>
  )
}

function BurgerIcon() {
  return (
    <svg width="30" height="17" viewBox="0 0 30 17" fill="none" aria-hidden="true">
      <rect y="0"  width="30" height="1.5" fill="white" />
      <rect y="8"  width="20" height="1.5" fill="white" />
      <rect y="16" width="30" height="1.5" fill="white" />
    </svg>
  )
}

export default function HeroSection() {
  const [menuOpen, setMenuOpen]   = useState(false)
  const [taglineIdx, setTaglineIdx] = useState(0)
  const [visible, setVisible]     = useState(true)
  const [videoIdx, setVideoIdx]   = useState(0)

  useEffect(() => {
    const id = setInterval(() => {
      setVisible(false)
      setTimeout(() => {
        setTaglineIdx((i) => (i + 1) % TAGLINES.length)
        setVisible(true)
      }, 600)
    }, 3500)
    return () => clearInterval(id)
  }, [])

  return (
    <section className="relative w-full h-screen overflow-hidden bg-black" style={{ pointerEvents: 'auto' }}>

      {/* ── Background video — cycles through all videos on end ── */}
      <div className="absolute inset-0 z-0 pointer-events-none">
        <video
          key={videoIdx}
          src={VIDEOS[videoIdx]}
          autoPlay
          muted
          playsInline
          onEnded={() => setVideoIdx((i) => (i + 1) % VIDEOS.length)}
          className="absolute inset-0 w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-black/45" />
      </div>

      {/* ── UI layer ── */}
      <div className="relative z-10 w-full h-full">

        {/* Left vertical nav — top-left, tighter spacing */}
        <nav className="absolute left-8 top-8 flex flex-col gap-3">
          {NAV_ITEMS.map((item) => (
            <a
              key={item}
              href="#"
              className="text-white/50 text-[11px] tracking-[0.4em] uppercase cursor-pointer
                hover:text-white transition-colors duration-300"
              style={{ fontFamily: 'var(--font-poppins)' }}
            >
              {item}
            </a>
          ))}
        </nav>

        {/* Top-center logo */}
        <div className="absolute top-8 left-1/2 -translate-x-1/2">
          <Logo />
        </div>

        {/* Top-right burger */}
        <button
          onClick={() => setMenuOpen(true)}
          aria-label="Open menu"
          className="absolute top-7 right-8 opacity-70 hover:opacity-100 transition-opacity duration-300 cursor-pointer"
        >
          <BurgerIcon />
        </button>

        {/* ── Centre rotating tagline ── */}
        <div className="absolute inset-0 flex items-center justify-center px-24 pointer-events-none">
          <h1
            className="text-center font-black uppercase leading-none tracking-tight"
            style={{
              fontFamily: 'var(--font-montserrat)',
              color: 'white',
              fontSize: 'clamp(2.6rem, 6vw, 5.5rem)',
              opacity: visible ? 1 : 0,
              transition: 'opacity 0.6s ease',
              whiteSpace: 'pre-line',
            }}
          >
            {TAGLINES[taglineIdx]}
          </h1>
        </div>

      </div>

      {/* Slide-out menu */}
      <SlideMenu isOpen={menuOpen} onClose={() => setMenuOpen(false)} />
    </section>
  )
}
