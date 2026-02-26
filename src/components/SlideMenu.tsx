'use client'

import { useEffect } from 'react'

const NAV_ITEMS = ['HOME', 'WORK', 'SERVICES', 'ABOUT', 'CONTACT']
const SOCIALS = ['INSTAGRAM', 'VIMEO', 'LINKEDIN', 'FACEBOOK']

interface Props {
  isOpen: boolean
  onClose: () => void
}

export default function SlideMenu({ isOpen, onClose }: Props) {
  useEffect(() => {
    document.body.style.overflow = isOpen ? 'hidden' : ''
    return () => {
      document.body.style.overflow = ''
    }
  }, [isOpen])

  return (
    <>
      {/* Blurred backdrop */}
      <div
        onClick={onClose}
        className={`fixed inset-0 z-40 backdrop-blur-sm bg-black/40 transition-opacity duration-500 ${
          isOpen ? 'opacity-100 pointer-events-auto' : 'opacity-0 pointer-events-none'
        }`}
      />

      {/* Menu panel */}
      <div
        className={`fixed top-0 right-0 h-full z-50 bg-black flex flex-col justify-between px-10 py-10
          transition-transform duration-500 ease-in-out w-[360px] md:w-[420px]
          ${isOpen ? 'translate-x-0' : 'translate-x-full'}`}
      >
        {/* Close button */}
        <div className="flex justify-end">
          <button
            onClick={onClose}
            className="text-white/40 hover:text-white text-[10px] tracking-[0.3em] uppercase transition-colors cursor-pointer"
          >
            CLOSE ✕
          </button>
        </div>

        {/* Nav items — BTS removed, slight spacing added */}
        <nav className="flex flex-col gap-4 mt-4">
          {NAV_ITEMS.map((item, i) => (
            <a
              key={item}
              href="#"
              className="text-white font-black uppercase leading-none tracking-tight
                hover:text-white/30 transition-colors duration-300 cursor-pointer"
              style={{
                fontFamily: 'var(--font-montserrat)',
                fontSize: 'clamp(2.8rem, 5.5vw, 4rem)',
                transitionDelay: isOpen ? `${i * 40}ms` : '0ms',
              }}
            >
              {item}
            </a>
          ))}
        </nav>

        {/* Socials — no label, no commas, just spaced */}
        <div className="flex flex-wrap items-center gap-5">
          {SOCIALS.map((s) => (
            <span
              key={s}
              className="text-white/40 text-[10px] tracking-[0.25em] hover:text-white cursor-pointer transition-colors"
              style={{ fontFamily: 'var(--font-poppins)' }}
            >
              {s}
            </span>
          ))}
        </div>
      </div>
    </>
  )
}
